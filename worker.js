const COOKIE_ACCESS = "phisther_access";
const COOKIE_REFRESH = "phisther_refresh";
const cookie = (name, value, maxAge) => `${name}=${value}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${maxAge}`;
const clearCookie = (name) => `${name}=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0`;
function cookies(request) {
  return Object.fromEntries((request.headers.get("Cookie") || "").split(";").map(part => {
    const index = part.indexOf("=");
    return index < 0 ? ["", ""] : [part.slice(0, index).trim(), part.slice(index + 1).trim()];
  }));
}
async function supabaseUser(env, accessToken) {
  const response = await fetch(env.SUPABASE_URL + "/auth/v1/user", {
    headers: { apikey: env.SUPABASE_PUBLISHABLE_KEY, Authorization: "Bearer " + accessToken }
  });
  if (!response.ok) return null;
  return response.json();
}
async function refreshTokens(env, refreshToken) {
  const response = await fetch(env.SUPABASE_URL + "/auth/v1/token?grant_type=refresh_token", {
    method: "POST",
    headers: { apikey: env.SUPABASE_PUBLISHABLE_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ refresh_token: refreshToken })
  });
  if (!response.ok) return null;
  return response.json();
}
function sessionHeaders(session) {
  const headers = new Headers({ "Cache-Control": "no-store" });
  headers.append("Set-Cookie", cookie(COOKIE_ACCESS, session.access_token, Math.max(60, session.expires_in || 3600)));
  headers.append("Set-Cookie", cookie(COOKIE_REFRESH, session.refresh_token, 60 * 60 * 24 * 30));
  return headers;
}
async function getSession(request, env) {
  const jar = cookies(request);
  if (jar[COOKIE_ACCESS]) {
    const user = await supabaseUser(env, jar[COOKIE_ACCESS]);
    if (user) return { user, accessToken: jar[COOKIE_ACCESS], headers: new Headers({ "Cache-Control": "no-store" }) };
  }
  if (jar[COOKIE_REFRESH]) {
    const session = await refreshTokens(env, jar[COOKIE_REFRESH]);
    if (session?.access_token) {
      const user = await supabaseUser(env, session.access_token);
      if (user) return { user, accessToken: session.access_token, headers: sessionHeaders(session) };
    }
  }
  return null;
}
function clearSessionHeaders() {
  const headers = new Headers({ "Cache-Control": "no-store" });
  headers.append("Set-Cookie", clearCookie(COOKIE_ACCESS));
  headers.append("Set-Cookie", clearCookie(COOKIE_REFRESH));
  return headers;
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/health") {
      return Response.json({ ok: true, service: "PHISTHER API", status: "operational", platform: "Cloudflare Workers", timestamp: new Date().toISOString() }, { headers: { "Cache-Control": "no-store" } });
    }
    if (url.pathname.startsWith("/api/") && (!env.SUPABASE_URL || !env.SUPABASE_PUBLISHABLE_KEY)) {
      return Response.json({ error: "Supabase is not configured on this Worker." }, { status: 503 });
    }
    if (url.pathname === "/api/session" && request.method === "DELETE") {
      return new Response(null, { status: 204, headers: clearSessionHeaders() });
    }
    if (url.pathname === "/api/session" && request.method === "POST") {
      let body;
      try { body = await request.json(); } catch { return Response.json({ error: "Invalid JSON body." }, { status: 400 }); }
      if (!body?.access_token || !body?.refresh_token) return Response.json({ error: "Missing session tokens." }, { status: 400 });
      const user = await supabaseUser(env, body.access_token);
      if (!user) return Response.json({ error: "Invalid or expired sign-in session." }, { status: 401 });
      const headers = new Headers(sessionHeaders({ access_token: body.access_token, refresh_token: body.refresh_token, expires_in: 3600 }));
      return Response.json({ ok: true }, { headers });
    }
    if (url.pathname === "/api/me") {
      const session = await getSession(request, env);
      if (!session) return Response.json({ error: "Unauthorized" }, { status: 401, headers: clearSessionHeaders() });
      return Response.json({ user: { id: session.user.id, email: session.user.email } }, { headers: session.headers });
    }
    if (url.pathname === "/account" || url.pathname === "/account.html") {
      const session = await getSession(request, env);
      if (!session) return Response.redirect(new URL("/login.html", request.url), 302);
      const response = await env.ASSETS.fetch(new Request(new URL("/account.html", request.url), request));
      const headers = new Headers(response.headers);
      for (const value of (session.headers.getSetCookie?.() || [])) headers.append("Set-Cookie", value);
      headers.set("Cache-Control", "no-store");
      return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
    }
    return env.ASSETS.fetch(request);
  }
};