const OWNER_EMAIL = "christopher.hudson2006@gmail.com";
const DIRECTORY_URL = "https://vampdrvn.github.io/Warframe-Concepts/";
const PUBLIC_CORS_ORIGIN = "https://vampdrvn.github.io";
const GITHUB_API_ROOT = "https://api.github.com/repos/VampDrvn/Warframe-Concepts/contents";
const GITHUB_BRANCH = "main";
const MAX_BODY_BYTES = 512 * 1024;

function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...extraHeaders,
    },
  });
}

function catalogCorsHeaders() {
  return {
    "access-control-allow-origin": PUBLIC_CORS_ORIGIN,
    "access-control-allow-methods": "GET, OPTIONS",
    "access-control-allow-headers": "content-type",
    "access-control-max-age": "86400",
    vary: "Origin",
  };
}

async function getAuthorizedIdentity(ctx) {
  if (!ctx?.access) return null;
  try {
    const identity = await ctx.access.getIdentity();
    if (String(identity?.email || "").toLowerCase() !== OWNER_EMAIL) return null;
    return identity;
  } catch {
    return null;
  }
}

async function serveWorkshopPage() {
  const source = await fetch(DIRECTORY_URL, { redirect: "follow" });
  if (!source.ok) {
    return new Response("The public directory could not be loaded for the Workshop.", {
      status: 502,
      headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
    });
  }

  const html = await source.text();
  const bootstrap = '<script>window.WARFRAME_WORKSHOP_MODE=true;document.documentElement.classList.add("workshop-admin-mode");</script>';
  if (!html.includes("</head>")) {
    return new Response("The directory page is missing its head element.", {
      status: 502,
      headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
    });
  }

  return new Response(html.replace("</head>", `${bootstrap}</head>`), {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      "referrer-policy": "strict-origin-when-cross-origin",
    },
  });
}

async function serveDataModule(filename) {
  const upstreamUrl = `${DIRECTORY_URL}data/${filename}`;
  try {
    const upstream = await fetch(upstreamUrl, {
      headers: { accept: "text/javascript, application/javascript, */*" },
      redirect: "follow",
    });
    if (!upstream.ok) {
      return new Response("The Workshop data module could not be loaded.", {
        status: 502,
        headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
      });
    }
    return new Response(await upstream.text(), {
      headers: {
        "content-type": "text/javascript; charset=utf-8",
        "cache-control": "no-store",
        "x-content-type-options": "nosniff",
      },
    });
  } catch {
    return new Response("The Workshop data module could not be loaded.", {
      status: 502,
      headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
    });
  }
}

async function readCatalog(db) {
  const result = await db
    .prepare("SELECT kind, item_json FROM concepts ORDER BY created_at ASC, id ASC")
    .all();
  const catalog = { warframes: [], weapons: [] };

  for (const row of result.results || []) {
    let item;
    try {
      item = JSON.parse(row.item_json);
    } catch {
      continue;
    }
    if (row.kind === "frame") catalog.warframes.push(item);
    if (row.kind === "weapon") catalog.weapons.push(item);
  }

  return catalog;
}

function decodeBase64Utf8(value) {
  const binary = atob(value.replace(/\s/g, ""));
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function encodeBase64Utf8(value) {
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return btoa(binary);
}

function parseCatalogModule(source, exportName) {
  const prefix = `export const ${exportName} = `;
  if (!source.startsWith(prefix)) throw new Error("GitHub catalog module has an unexpected format.");
  const json = source.slice(prefix.length).trim();
  const withoutSemicolon = json.endsWith(";") ? json.slice(0, -1).trimEnd() : json;
  const records = JSON.parse(withoutSemicolon);
  if (!Array.isArray(records)) throw new Error("GitHub catalog module does not contain an array.");
  return records;
}

function mergeById(existing, published) {
  const publishedById = new Map(
    published.filter((item) => item && typeof item.id === "string").map((item) => [item.id, item]),
  );
  const existingIds = new Set(existing.map((item) => item?.id).filter(Boolean));
  const merged = existing.map((item) => publishedById.get(item?.id) || item);
  for (const [id, item] of publishedById) {
    if (!existingIds.has(id)) merged.push(item);
  }
  return merged;
}

function githubHeaders(token) {
  return {
    accept: "application/vnd.github+json",
    authorization: `Bearer ${token}`,
    "x-github-api-version": "2022-11-28",
    "user-agent": "Warframe-Concepts-Workshop",
  };
}

async function readGithubModule(token, path) {
  const url = `${GITHUB_API_ROOT}/${path}?ref=${encodeURIComponent(GITHUB_BRANCH)}`;
  const response = await fetch(url, { headers: githubHeaders(token) });
  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new Error("GitHub rejected the sync credential. Check that it has Contents read/write access to this repository.");
    }
    throw new Error(`GitHub could not read ${path} (HTTP ${response.status}).`);
  }
  const file = await response.json();
  if (typeof file.content !== "string" || typeof file.sha !== "string") {
    throw new Error(`GitHub returned an invalid file response for ${path}.`);
  }
  return { sha: file.sha, content: decodeBase64Utf8(file.content) };
}

async function updateGithubModule(token, path, exportName, records, conceptName) {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const current = await readGithubModule(token, path);
    const merged = mergeById(parseCatalogModule(current.content, exportName), records);
    const nextContent = `export const ${exportName} = ${JSON.stringify(merged, null, 2)};\n`;
    if (nextContent === current.content) return { path, action: "already-current" };

    const response = await fetch(`${GITHUB_API_ROOT}/${path}`, {
      method: "PUT",
      headers: { ...githubHeaders(token), "content-type": "application/json" },
      body: JSON.stringify({
        message: `Publish ${conceptName} from Workshop`,
        content: encodeBase64Utf8(nextContent),
        sha: current.sha,
        branch: GITHUB_BRANCH,
      }),
    });
    if (response.ok) {
      const result = await response.json();
      return { path, action: "updated", commit: result.commit?.sha || null };
    }
    if (attempt === 0 && (response.status === 409 || response.status === 422)) continue;
    if (response.status === 401 || response.status === 403) {
      throw new Error("GitHub rejected the sync credential. Check that it has Contents read/write access to this repository.");
    }
    throw new Error(`GitHub could not update ${path} (HTTP ${response.status}).`);
  }
  throw new Error(`GitHub could not update ${path} because the file changed concurrently; publish again to retry.`);
}

async function syncGithubCatalog(env, catalog, conceptName) {
  const token = env.GITHUB_CONTENTS_TOKEN;
  if (!token) {
    return {
      ok: false,
      error: "GitHub sync is not configured yet. Add a fine-grained GitHub token as the Worker secret GITHUB_CONTENTS_TOKEN (Contents: read/write for VampDrvn/Warframe-Concepts).",
    };
  }

  try {
    const files = await Promise.all([
      updateGithubModule(token, "data/warframes.js", "warframes", catalog.warframes, conceptName),
      updateGithubModule(token, "data/weapons.js", "weapons", catalog.weapons, conceptName),
    ]);
    return { ok: true, files };
  } catch (error) {
    return { ok: false, error: error?.message || "GitHub synchronization failed." };
  }
}

async function publishConcept(request, env, ctx) {
  const identity = await getAuthorizedIdentity(ctx);
  if (!identity) return jsonResponse({ error: "Workshop access is restricted." }, 403);

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ error: "The concept payload is too large." }, 413);
  }
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return jsonResponse({ error: "Expected an application/json request." }, 415);
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ error: "Invalid JSON payload." }, 400);
  }
  if (new TextEncoder().encode(JSON.stringify(payload)).byteLength > MAX_BODY_BYTES) {
    return jsonResponse({ error: "The concept payload is too large." }, 413);
  }

  const kind = payload?.type;
  const item = payload?.item;
  if (!new Set(["frame", "weapon"]).has(kind)) {
    return jsonResponse({ error: "Type must be frame or weapon." }, 400);
  }
  if (!item || typeof item !== "object" || Array.isArray(item)) {
    return jsonResponse({ error: "A concept object is required." }, 400);
  }
  if (typeof item.id !== "string" || !/^[a-z0-9][a-z0-9-]{0,79}$/.test(item.id)) {
    return jsonResponse({ error: "The concept ID is invalid." }, 400);
  }
  if (typeof item.name !== "string" || !item.name.trim() || item.name.length > 120) {
    return jsonResponse({ error: "The concept name is required and must be at most 120 characters." }, 400);
  }

  const timestamp = new Date().toISOString();
  try {
    await env.DB.prepare(
      `INSERT INTO concepts (id, kind, item_json, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(kind, id) DO UPDATE SET
         item_json = excluded.item_json,
         updated_at = excluded.updated_at`,
    )
      .bind(item.id, kind, JSON.stringify(item), timestamp, timestamp)
      .run();
  } catch {
    return jsonResponse({ error: "The concept could not be saved. Please try again." }, 500);
  }

  let catalog;
  try {
    catalog = await readCatalog(env.DB);
  } catch {
    return jsonResponse({ error: "The concept was saved, but the catalog could not be prepared for GitHub sync. Publish again to retry." }, 503);
  }
  const github_sync = await syncGithubCatalog(env, catalog, item.name.trim());
  return jsonResponse({ ok: true, type: kind, item, updated_at: timestamp, github_sync });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === "/api/catalog" && request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: catalogCorsHeaders() });
    }

    if (request.method === "GET" && path === "/data/warframes.js") {
      return serveDataModule("warframes.js");
    }

    if (request.method === "GET" && path === "/data/weapons.js") {
      return serveDataModule("weapons.js");
    }

    if (path === "/api/catalog" && request.method === "GET") {
      try {
        return jsonResponse(await readCatalog(env.DB), 200, catalogCorsHeaders());
      } catch {
        return jsonResponse({ error: "The live catalog is temporarily unavailable." }, 503, catalogCorsHeaders());
      }
    }

    if ((path === "/admin" || path === "/admin/") && request.method === "GET") {
      if (!(await getAuthorizedIdentity(ctx))) {
        return new Response("Workshop access is restricted.", {
          status: 403,
          headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
        });
      }
      if (path === "/admin/") {
        const canonicalUrl = new URL(url);
        canonicalUrl.pathname = "/admin";
        return Response.redirect(canonicalUrl, 302);
      }
      return serveWorkshopPage();
    }

    if (path === "/admin/publish" && request.method === "POST") {
      return publishConcept(request, env, ctx);
    }

    if (path === "/") {
      return jsonResponse({
        service: "Warframe Concept Directory API",
        catalog: "/api/catalog",
        workshop: "/admin",
      });
    }

    return new Response("Not found", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  },
};
