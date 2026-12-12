// AirForShare single-file Worker (Workers KV, free plan)
const HTML = "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\">\n<meta name=\"theme-color\" content=\"#008069\">\n<title>AirForShare</title>\n<link rel=\"icon\" href=\"data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>\ud83d\udce1</text></svg>\">\n<style>\n:root{--hd:#008069;--hd-ink:#fff;--bg:#efeae2;--in:#fff;--out:#d9fdd3;--ink:#111b21;--muted:#667781;--bar:#f0f2f5;--field:#fff;--accent:#00a884;--line:#d1d7db;--notice:#fff5c4;--danger:#d93025;color-scheme:light}\n@media (prefers-color-scheme:dark){:root{--hd:#202c33;--hd-ink:#e9edef;--bg:#0b141a;--in:#202c33;--out:#005c4b;--ink:#e9edef;--muted:#8696a0;--bar:#202c33;--field:#2a3942;--line:#2a3942;--notice:#182229;--danger:#ff7b6b;color-scheme:dark}}\n*{box-sizing:border-box}\nhtml,body{height:100%;margin:0}\nbody{display:flex;flex-direction:column;background:var(--bg);color:var(--ink);font:15px/1.4 system-ui,-apple-system,\"Segoe UI\",Roboto,Helvetica,Arial,sans-serif;max-width:900px;margin:0 auto;box-shadow:0 0 0 1px var(--line)}\nbutton{font:inherit;color:inherit;border:0;background:none;cursor:pointer}\n:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n\nheader{position:relative;display:flex;align-items:center;gap:12px;padding:10px 14px;padding-top:calc(10px + env(safe-area-inset-top,0px));background:var(--hd);color:var(--hd-ink);cursor:pointer;user-select:none}\n.av{width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.2);display:grid;place-items:center;font-size:20px;flex-shrink:0}\n.hd-t{min-width:0;flex:1}\n.hd-t b{display:block;font-size:16px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.hd-t small{opacity:.8;font-size:12.5px}\n.dots{font-size:22px;line-height:1;opacity:.9;padding:0 4px}\n\n#bar{height:3px;background:transparent;display:none}\n#bar i{display:block;height:100%;width:0;background:var(--accent)}\n\n#panel{position:absolute;top:100%;left:0;right:0;z-index:5;background:var(--in);color:var(--ink);padding:16px;border-bottom:1px solid var(--line);box-shadow:0 8px 20px rgba(0,0,0,.18);display:none;cursor:default}\n#panel.open{display:block}\n#panel p{margin:0 0 10px;color:var(--muted);font-size:13px}\n.codebig{display:flex;gap:8px;margin-bottom:14px}\n.codebig span{flex:1;max-width:56px;aspect-ratio:3/4;display:grid;place-items:center;background:var(--hd);color:var(--hd-ink);border-radius:10px;font-size:26px;font-weight:700}\n.prow{display:flex;gap:8px;flex-wrap:wrap;align-items:center}\n.prow input{flex:1;min-width:120px;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--field);color:var(--ink);font:inherit}\n.pbtn{padding:10px 14px;border-radius:10px;border:1px solid var(--line);font-weight:500}\n.pbtn.go{background:var(--accent);border-color:var(--accent);color:#fff}\n\n#chat{flex:1;overflow-y:auto;padding:12px 10px 8px;display:flex;flex-direction:column;gap:4px;\n  background-image:radial-gradient(rgba(127,127,127,.07) 1px,transparent 1px);background-size:18px 18px}\n#chat.over{outline:3px dashed var(--accent);outline-offset:-8px}\n.notice{align-self:center;max-width:85%;text-align:center;background:var(--notice);color:var(--muted);font-size:12.5px;padding:6px 12px;border-radius:8px;margin:4px 0 10px;box-shadow:0 1px .5px rgba(0,0,0,.1)}\n.empty{align-self:center;color:var(--muted);font-size:13px;margin-top:20px;text-align:center}\n\n.msg{display:flex}\n.msg.out{justify-content:flex-end}\n.b{max-width:min(82%,560px);padding:6px 8px 5px 9px;border-radius:9px;box-shadow:0 1px .5px rgba(0,0,0,.13);background:var(--in);position:relative}\n.out .b{background:var(--out);border-top-right-radius:2px}\n.in .b{border-top-left-radius:2px}\n.txt{white-space:pre-wrap;overflow-wrap:anywhere;margin:0}\n.file{display:flex;gap:10px;align-items:center;min-width:200px}\n.fic{width:40px;height:40px;border-radius:8px;background:rgba(127,127,127,.18);display:grid;place-items:center;font-size:20px;flex-shrink:0}\n.fn{font-weight:500;overflow-wrap:anywhere}\n.fs{color:var(--muted);font-size:12px}\n.foot{display:flex;gap:10px;justify-content:flex-end;align-items:center;margin-top:2px;font-size:11.5px;color:var(--muted)}\n.foot .lnk{color:var(--muted);text-decoration:underline;padding:2px 0;font-size:11.5px}\n.foot .lnk.del:hover{color:var(--danger)}\na.lnk{color:var(--accent)!important;font-weight:600;text-decoration:none!important}\n\n.comp{display:flex;gap:8px;align-items:flex-end;padding:8px 10px;padding-bottom:calc(8px + env(safe-area-inset-bottom,0px));background:var(--bar)}\n.comp .ib{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;flex-shrink:0;color:var(--muted)}\n.comp .ib:hover{background:rgba(127,127,127,.15)}\n.comp textarea{flex:1;resize:none;max-height:120px;padding:11px 14px;border:0;border-radius:22px;background:var(--field);color:var(--ink);font:inherit;line-height:1.3;height:44px}\n.comp textarea:focus{outline:none}\n.comp .send{background:var(--accent);color:#fff}\n.comp .send:hover{background:var(--accent)}\nsvg{width:24px;height:24px;fill:currentColor}\n\n#toast{position:fixed;left:50%;bottom:84px;transform:translateX(-50%);background:#323232;color:#fff;padding:9px 16px;border-radius:8px;font-size:13.5px;display:none;max-width:90%;text-align:center;z-index:9}\n</style>\n</head>\n<body>\n<header id=\"hd\" aria-label=\"Room options\" role=\"button\" tabindex=\"0\" aria-expanded=\"false\">\n  <div class=\"av\">\ud83d\udce1</div>\n  <div class=\"hd-t\"><b id=\"title\">AirForShare</b><small>tap for room options</small></div>\n  <span class=\"dots\" aria-hidden=\"true\">\u22ee</span>\n  <div id=\"panel\" role=\"dialog\" aria-label=\"Room\">\n    <p>Open this page on another device and enter this code</p>\n    <div class=\"codebig\" id=\"code\" aria-live=\"polite\"></div>\n    <div class=\"prow\" style=\"margin-bottom:10px\">\n      <input id=\"join\" placeholder=\"Enter code\" maxlength=\"8\" autocomplete=\"off\" aria-label=\"Room code\">\n      <button class=\"pbtn go\" id=\"joinBtn\">Join</button>\n    </div>\n    <div class=\"prow\">\n      <button class=\"pbtn\" id=\"newBtn\">New code</button>\n      <button class=\"pbtn\" id=\"linkBtn\">Copy link</button>\n    </div>\n  </div>\n</header>\n<div id=\"bar\"><i></i></div>\n\n<main id=\"chat\" aria-live=\"polite\"></main>\n\n<div class=\"comp\">\n  <button class=\"ib\" id=\"attach\" aria-label=\"Attach files\"><svg viewBox=\"0 0 24 24\"><path d=\"M16.5 6.5v9.8a4.5 4.5 0 0 1-9 0V5.8a3 3 0 0 1 6 0v9.5a1.5 1.5 0 0 1-3 0V7h-1.5v8.3a3 3 0 0 0 6 0V5.8a4.5 4.5 0 0 0-9 0v10.5a6 6 0 0 0 12 0V6.5z\"/></svg></button>\n  <input type=\"file\" id=\"file\" multiple hidden>\n  <textarea id=\"text\" rows=\"1\" placeholder=\"Type a message\" aria-label=\"Message\"></textarea>\n  <button class=\"ib send\" id=\"send\" aria-label=\"Send\"><svg viewBox=\"0 0 24 24\"><path d=\"M2 21l21-9L2 3v7l15 2-15 2z\"/></svg></button>\n</div>\n<div id=\"toast\" role=\"status\"></div>\n\n<script>\nconst $ = (s) => document.querySelector(s);\nconst RE = /^[a-z0-9]{4,8}$/;\nconst MAX = 25 * 1024 * 1024;\nlet code = \"\", sig = \"\";\nconst textCache = new Map();\nconst mine = (() => { try { return new Set(JSON.parse(localStorage.getItem(\"afs-mine\") || \"[]\")); } catch { return new Set(); } })();\nconst remember = (id) => { mine.add(id); try { localStorage.setItem(\"afs-mine\", JSON.stringify([...mine].slice(-300))); } catch {} };\n\nconst newCode = () => String(crypto.getRandomValues(new Uint32Array(1))[0] % 100000).padStart(5, \"0\");\nconst fmt = (n) => n < 1024 ? n + \" B\" : n < 1048576 ? (n / 1024).toFixed(1) + \" KB\" : (n / 1048576).toFixed(1) + \" MB\";\nconst hhmm = (t) => new Date(t).toLocaleTimeString([], { hour: \"2-digit\", minute: \"2-digit\" });\nlet toastT;\nconst say = (t) => { const el = $(\"#toast\"); clearTimeout(toastT); if (!t) { el.style.display = \"none\"; return; } el.textContent = t; el.style.display = \"block\"; toastT = setTimeout(() => el.style.display = \"none\", 3500); };\nconst nearBottom = () => { const c = $(\"#chat\"); return c.scrollHeight - c.scrollTop - c.clientHeight < 140; };\nconst toBottom = () => { const c = $(\"#chat\"); c.scrollTop = c.scrollHeight; };\n\nfunction setCode(c) {\n  code = c.toLowerCase(); sig = \"\";\n  history.replaceState(null, \"\", \"#\" + code);\n  $(\"#title\").textContent = \"Room \" + code;\n  $(\"#code\").replaceChildren(...[...code].map((ch) => Object.assign(document.createElement(\"span\"), { textContent: ch })));\n  $(\"#chat\").replaceChildren(notice());\n  refresh(true);\n}\n\nfunction notice() {\n  const n = document.createElement(\"div\"); n.className = \"notice\";\n  n.textContent = \"Messages and files vanish after 1 hour. Open this page on another device and join this room to share.\";\n  return n;\n}\n\nasync function api(path, opts) {\n  const r = await fetch(`/api/${code}/${path}`, opts);\n  if (!r.ok) { let e = \"Something went wrong\"; try { e = (await r.json()).error || e; } catch {} throw new Error(e); }\n  return r;\n}\n\nasync function refresh(force) {\n  try {\n    const { items } = await (await api(\"items\")).json();\n    const s = items.map((i) => i.id).join();\n    if (s === sig && !force) return;\n    const stick = nearBottom() || !sig || (items[0] && mine.has(items[0].id));\n    sig = s;\n    const chat = $(\"#chat\");\n    const nodes = [notice()];\n    if (!items.length) { const e = document.createElement(\"div\"); e.className = \"empty\"; e.textContent = \"No messages yet. Type something or attach a file.\"; nodes.push(e); }\n    else nodes.push(...items.slice().reverse().map((i) => bubble(i, () => { if (stick) toBottom(); })));\n    chat.replaceChildren(...nodes);\n    if (stick) toBottom();\n  } catch (e) { say(e.message); }\n}\n\nfunction lnk(label, fn, cls) { const b = document.createElement(\"button\"); b.className = \"lnk \" + (cls || \"\"); b.textContent = label; b.onclick = () => fn(b).catch((e) => say(e.message)); return b; }\n\nfunction bubble(i, onLoad) {\n  const row = document.createElement(\"div\"); row.className = \"msg \" + (mine.has(i.id) ? \"out\" : \"in\");\n  const b = document.createElement(\"div\"); b.className = \"b\";\n  const foot = document.createElement(\"div\"); foot.className = \"foot\";\n  const time = document.createElement(\"span\"); time.textContent = hhmm(i.uploaded);\n\n  if (i.kind === \"text\") {\n    const p = document.createElement(\"p\"); p.className = \"txt\"; p.textContent = \"\u2026\"; b.append(p);\n    (textCache.has(i.id) ? Promise.resolve(textCache.get(i.id)) : api(\"file/\" + i.id).then((r) => r.text()))\n      .then((t) => { textCache.set(i.id, t); p.textContent = t; onLoad(); })\n      .catch(() => p.textContent = \"(expired)\");\n    foot.append(lnk(\"Copy\", async (btn) => { await navigator.clipboard.writeText(textCache.get(i.id) || \"\"); btn.textContent = \"Copied\"; setTimeout(() => btn.textContent = \"Copy\", 1200); }));\n  } else {\n    const f = document.createElement(\"div\"); f.className = \"file\";\n    const ic = document.createElement(\"div\"); ic.className = \"fic\"; ic.textContent = \"\ud83d\udcc4\";\n    const d = document.createElement(\"div\");\n    const n = document.createElement(\"div\"); n.className = \"fn\"; n.textContent = i.name;\n    const s = document.createElement(\"div\"); s.className = \"fs\"; s.textContent = fmt(i.size);\n    d.append(n, s); f.append(ic, d); b.append(f);\n    const a = document.createElement(\"a\"); a.className = \"lnk\"; a.textContent = \"Download\"; a.href = `/api/${code}/file/${i.id}`; a.download = i.name;\n    foot.append(a);\n  }\n  foot.append(lnk(\"Delete\", async () => { await api(\"file/\" + i.id, { method: \"DELETE\" }); sig = \"\"; refresh(); }, \"del\"), time);\n  b.append(foot); row.append(b); return row;\n}\n\nasync function sendText() {\n  const ta = $(\"#text\"), t = ta.value;\n  if (!t.trim()) return;\n  try {\n    const r = await api(\"text\", { method: \"POST\", headers: { \"content-type\": \"application/json\" }, body: JSON.stringify({ text: t }) });\n    remember((await r.json()).id);\n    ta.value = \"\"; grow(); sig = \"\"; await refresh(); toBottom();\n  } catch (e) { say(e.message); }\n}\n\nfunction upload(file) {\n  return new Promise((res) => {\n    if (file.size > MAX) { say(`${file.name} is larger than 25 MB.`); return res(); }\n    const x = new XMLHttpRequest(), bar = $(\"#bar\"), fill = bar.firstElementChild;\n    x.open(\"POST\", `/api/${code}/file?name=${encodeURIComponent(file.name)}`);\n    x.setRequestHeader(\"content-type\", file.type || \"application/octet-stream\");\n    bar.style.display = \"block\"; fill.style.width = \"0\";\n    x.upload.onprogress = (e) => { if (e.lengthComputable) fill.style.width = (e.loaded / e.total * 100) + \"%\"; };\n    x.onloadend = () => {\n      bar.style.display = \"none\";\n      if (x.status >= 400) { try { say(JSON.parse(x.responseText).error); } catch { say(\"Upload failed.\"); } }\n      else { try { remember(JSON.parse(x.responseText).id); } catch {} }\n      res();\n    };\n    x.send(file);\n  });\n}\nasync function uploadAll(files) { for (const f of files) await upload(f); sig = \"\"; await refresh(); toBottom(); }\n\nconst ta = $(\"#text\");\nfunction grow() { ta.style.height = \"auto\"; ta.style.height = Math.min(ta.scrollHeight, 120) + \"px\"; }\nta.addEventListener(\"input\", grow);\nta.addEventListener(\"keydown\", (e) => { if (e.key === \"Enter\" && !e.shiftKey && matchMedia(\"(pointer:fine)\").matches) { e.preventDefault(); sendText(); } });\nta.addEventListener(\"paste\", (e) => { const fs = [...(e.clipboardData?.files || [])]; if (fs.length) { e.preventDefault(); uploadAll(fs); } });\n$(\"#send\").onclick = sendText;\n$(\"#attach\").onclick = () => $(\"#file\").click();\n$(\"#file\").onchange = (e) => { uploadAll([...e.target.files]); e.target.value = \"\"; };\n\nconst chat = $(\"#chat\");\n[\"dragenter\", \"dragover\"].forEach((ev) => chat.addEventListener(ev, (e) => { e.preventDefault(); chat.classList.add(\"over\"); }));\n[\"dragleave\", \"drop\"].forEach((ev) => chat.addEventListener(ev, (e) => { e.preventDefault(); chat.classList.remove(\"over\"); }));\nchat.addEventListener(\"drop\", (e) => uploadAll([...e.dataTransfer.files]));\n\nconst panel = $(\"#panel\"), hd = $(\"#hd\");\nconst togglePanel = (open) => { panel.classList.toggle(\"open\", open); hd.setAttribute(\"aria-expanded\", panel.classList.contains(\"open\")); };\nhd.addEventListener(\"click\", (e) => { if (panel.contains(e.target)) return; togglePanel(); });\nhd.addEventListener(\"keydown\", (e) => { if (e.target === hd && (e.key === \"Enter\" || e.key === \" \")) { e.preventDefault(); togglePanel(); } });\ndocument.addEventListener(\"keydown\", (e) => { if (e.key === \"Escape\") togglePanel(false); });\n\nconst join = () => { const c = $(\"#join\").value.trim().toLowerCase(); if (!RE.test(c)) return say(\"Codes are 4 to 8 letters or numbers.\"); $(\"#join\").value = \"\"; togglePanel(false); setCode(c); };\n$(\"#joinBtn\").onclick = join;\n$(\"#join\").onkeydown = (e) => { if (e.key === \"Enter\") join(); };\n$(\"#newBtn\").onclick = () => { togglePanel(false); setCode(newCode()); };\n$(\"#linkBtn\").onclick = async (e) => { await navigator.clipboard.writeText(location.origin + \"/#\" + code); e.target.textContent = \"Link copied\"; setTimeout(() => e.target.textContent = \"Copy link\", 1400); };\naddEventListener(\"hashchange\", () => { const h = location.hash.slice(1).toLowerCase(); if (RE.test(h) && h !== code) setCode(h); });\n\nsetCode(RE.test(location.hash.slice(1).toLowerCase()) ? location.hash.slice(1) : newCode());\nsetInterval(() => { if (!document.hidden) refresh(); }, 5000);\n</script>\n</body>\n</html>\n";

// AirForShare API on Workers KV (free plan, no card needed).
// Per room: index key "i:<code>" (JSON list) + one key per item "f:<code>:<id>". Everything auto-expires in 1 hour.
const TTL_S = 60 * 60;
const TTL_MS = TTL_S * 1000;
const MAX_FILE = 25 * 1024 * 1024;      // KV value limit is 25 MB
const MAX_TEXT = 100 * 1024;

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

const readIndex = async (KV, code) => {
  const list = (await KV.get(`i:${code}`, "json")) || [];
  const now = Date.now();
  return list.filter((i) => now - i.uploaded < TTL_MS);
};
const writeIndex = (KV, code, list) =>
  list.length
    ? KV.put(`i:${code}`, JSON.stringify(list), { expirationTtl: TTL_S })
    : KV.delete(`i:${code}`);

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const m = url.pathname.match(/^\/api\/([a-z0-9]{4,8})\/(items|text|file)(?:\/([a-z0-9-]+))?$/i);
    if (!m) {
      if (url.pathname.startsWith("/api/")) return json({ error: "Not found" }, 404);
      return new Response(HTML, { headers: { "content-type": "text/html; charset=utf-8" } });
    }

    const code = m[1].toLowerCase();
    const route = m[2];
    const id = m[3];
    const KV = env.KV;
    const key = (i) => `f:${code}:${i}`;
    const newId = () => `${Date.now().toString(36)}-${crypto.randomUUID().slice(0, 6)}`;

    // List items in a room
    if (route === "items" && req.method === "GET") {
      const items = (await readIndex(KV, code)).sort((a, b) => b.uploaded - a.uploaded);
      return json({ items, ttlMs: TTL_MS });
    }

    // Send text
    if (route === "text" && req.method === "POST") {
      let body;
      try { body = await req.json(); } catch { return json({ error: "Invalid JSON" }, 400); }
      const text = String(body.text ?? "");
      if (!text.trim()) return json({ error: "Text is empty" }, 400);
      const size = new TextEncoder().encode(text).length;
      if (size > MAX_TEXT) return json({ error: "Text is too long (max 100 KB)" }, 413);
      const nid = newId();
      const item = { id: nid, kind: "text", name: "text", size, uploaded: Date.now() };
      await KV.put(key(nid), text, { expirationTtl: TTL_S, metadata: { kind: "text" } });
      await writeIndex(KV, code, [...(await readIndex(KV, code)), item]);
      return json({ id: nid }, 201);
    }

    // Upload file
    if (route === "file" && req.method === "POST" && !id) {
      const len = Number(req.headers.get("content-length"));
      if (len > MAX_FILE) return json({ error: "File is too large (max 25 MB)" }, 413);
      const buf = await req.arrayBuffer();
      if (!buf.byteLength) return json({ error: "Empty file" }, 400);
      if (buf.byteLength > MAX_FILE) return json({ error: "File is too large (max 25 MB)" }, 413);
      const name = (url.searchParams.get("name") || "file").slice(0, 100);
      const type = (req.headers.get("content-type") || "application/octet-stream").slice(0, 100);
      const nid = newId();
      const item = { id: nid, kind: "file", name, size: buf.byteLength, uploaded: Date.now() };
      await KV.put(key(nid), buf, { expirationTtl: TTL_S, metadata: { kind: "file", name, type } });
      await writeIndex(KV, code, [...(await readIndex(KV, code)), item]);
      return json({ id: nid }, 201);
    }

    // Download file / read text
    if (route === "file" && id && req.method === "GET") {
      const { value, metadata } = await KV.getWithMetadata(key(id), "arrayBuffer");
      if (!value) return json({ error: "Not found" }, 404);
      const headers = new Headers({ "cache-control": "no-store" });
      if (metadata?.kind === "text") {
        headers.set("content-type", "text/plain; charset=utf-8");
      } else {
        headers.set("content-type", metadata?.type || "application/octet-stream");
        headers.set("content-disposition", `attachment; filename*=UTF-8''${encodeURIComponent(metadata?.name || "file")}`);
        headers.set("content-length", String(value.byteLength));
        headers.set("x-content-type-options", "nosniff");
      }
      return new Response(value, { headers });
    }

    // Delete item
    if (route === "file" && id && req.method === "DELETE") {
      await KV.delete(key(id));
      await writeIndex(KV, code, (await readIndex(KV, code)).filter((i) => i.id !== id));
      return json({ ok: true });
    }

    return json({ error: "Method not allowed" }, 405);
  },
};
