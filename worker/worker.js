const OWNER_EMAIL = "christopher.hudson2006@gmail.com";
const DIRECTORY_URL = "https://vampdrvn.github.io/Warframe-Concepts/";
const PUBLIC_CORS_ORIGIN = "https://vampdrvn.github.io";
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

  return jsonResponse({ ok: true, type: kind, item, updated_at: timestamp });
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
