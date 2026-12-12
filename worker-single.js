// AirForShare single-file Worker (Workers KV, free plan)
const HTML = "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>AirForShare</title>\n<link rel=\"icon\" href=\"data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>\ud83d\udce1</text></svg>\">\n<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n<link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>\n<link href=\"https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&display=swap\" rel=\"stylesheet\">\n<style>\n:root{\n  --bg:#eaf1fb; --surface:#ffffff; --ink:#122240; --muted:#5b6b88; --line:#d3dcec;\n  --accent:#2457e6; --accent-ink:#ffffff; --tile:#122240; --tile-ink:#eaf1fb; --danger:#c0392b;\n  color-scheme:light;\n}\n@media (prefers-color-scheme:dark){\n  :root{--bg:#0e1626;--surface:#16213a;--ink:#e6edfa;--muted:#8fa0c0;--line:#263554;--accent:#5b86ff;--accent-ink:#0e1626;--tile:#e6edfa;--tile-ink:#122240;--danger:#ff7b6b;color-scheme:dark}\n}\n*{box-sizing:border-box}\nbody{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 \"Instrument Sans\",system-ui,-apple-system,\"Segoe UI\",sans-serif}\nmain{max-width:760px;margin:0 auto;padding:28px 18px 64px}\nheader{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:28px}\nh1{font-size:20px;margin:0;font-weight:700;letter-spacing:-.01em}\nheader span{color:var(--muted);font-size:14px}\n.room{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:26px 22px;text-align:center}\n.room p{margin:0 0 14px;color:var(--muted)}\n.code{display:flex;gap:10px;justify-content:center;margin-bottom:18px}\n.code span{width:clamp(48px,14vw,78px);aspect-ratio:3/4;display:grid;place-items:center;background:var(--tile);color:var(--tile-ink);border-radius:12px;font-size:clamp(30px,9vw,52px);font-weight:700}\n.row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}\nbutton,input,textarea{font:inherit;color:inherit}\nbutton{border:1px solid var(--line);background:transparent;padding:9px 14px;border-radius:10px;cursor:pointer}\nbutton:hover{border-color:var(--accent)}\nbutton.primary{background:var(--accent);color:var(--accent-ink);border-color:var(--accent);font-weight:600}\nbutton.danger{color:var(--danger)}\n:focus-visible{outline:3px solid var(--accent);outline-offset:2px}\ninput.join{width:130px;padding:9px 12px;border:1px solid var(--line);border-radius:10px;background:var(--bg);text-align:center}\n.grid{display:grid;gap:14px;margin-top:18px;grid-template-columns:1fr 1fr}\n@media(max-width:620px){.grid{grid-template-columns:1fr}}\n.card{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:16px}\n.card h2{font-size:15px;margin:0 0 10px}\ntextarea{width:100%;min-height:112px;resize:vertical;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--bg);margin-bottom:10px}\n.drop{display:grid;place-items:center;text-align:center;min-height:112px;margin-bottom:10px;border:2px dashed var(--line);border-radius:10px;color:var(--muted);cursor:pointer;padding:10px}\n.drop.over{border-color:var(--accent);color:var(--accent)}\n.bar{height:6px;background:var(--line);border-radius:3px;overflow:hidden;display:none}\n.bar i{display:block;height:100%;width:0;background:var(--accent)}\n.items{margin-top:18px}\n.items h2{font-size:15px;margin:0 0 10px}\n.item{display:flex;gap:12px;align-items:flex-start;justify-content:space-between;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin-bottom:8px}\n.item .body{min-width:0;flex:1}\n.item .name{font-weight:600;overflow-wrap:anywhere}\n.item .meta{color:var(--muted);font-size:13px}\n.item pre{margin:0;white-space:pre-wrap;overflow-wrap:anywhere;font:inherit}\n.item .acts{display:flex;gap:6px;flex-shrink:0}\n.empty{color:var(--muted);padding:18px 0;text-align:center}\n#msg{min-height:22px;margin-top:10px;font-size:14px;color:var(--danger);text-align:center}\n</style>\n</head>\n<body>\n<main>\n  <header><h1>AirForShare</h1><span>Share text and files between devices. Items vanish after 1 hour.</span></header>\n\n  <section class=\"room\" aria-label=\"Room\">\n    <p>Open this page on another device and enter this code</p>\n    <div class=\"code\" id=\"code\" aria-live=\"polite\"></div>\n    <div class=\"row\">\n      <input class=\"join\" id=\"join\" placeholder=\"Enter code\" maxlength=\"8\" autocomplete=\"off\" aria-label=\"Room code\">\n      <button id=\"joinBtn\">Join room</button>\n      <button id=\"newBtn\">New code</button>\n      <button id=\"linkBtn\" class=\"primary\">Copy link</button>\n    </div>\n  </section>\n\n  <div class=\"grid\">\n    <section class=\"card\">\n      <h2>Send text</h2>\n      <textarea id=\"text\" placeholder=\"Paste or type something\u2026\"></textarea>\n      <button class=\"primary\" id=\"sendText\">Send text</button>\n    </section>\n    <section class=\"card\">\n      <h2>Send files</h2>\n      <label class=\"drop\" id=\"drop\" tabindex=\"0\">Drop files here or tap to choose (max 25 MB each)\n        <input type=\"file\" id=\"file\" multiple hidden>\n      </label>\n      <div class=\"bar\" id=\"bar\"><i></i></div>\n    </section>\n  </div>\n  <div id=\"msg\" role=\"status\"></div>\n\n  <section class=\"items\">\n    <h2>In this room</h2>\n    <div id=\"list\"></div>\n  </section>\n</main>\n\n<script>\nconst $ = (s) => document.querySelector(s);\nconst RE = /^[a-z0-9]{4,8}$/;\nlet code = \"\", sig = \"\";\nconst textCache = new Map();\n\nconst newCode = () => String(crypto.getRandomValues(new Uint32Array(1))[0] % 100000).padStart(5, \"0\");\nconst fmt = (n) => n < 1024 ? n + \" B\" : n < 1048576 ? (n / 1024).toFixed(1) + \" KB\" : (n / 1048576).toFixed(1) + \" MB\";\nconst ago = (t) => { const m = Math.round((Date.now() - t) / 60000); return m < 1 ? \"just now\" : m + \" min ago\"; };\nconst say = (t) => { $(\"#msg\").textContent = t || \"\"; };\n\nfunction setCode(c) {\n  code = c.toLowerCase(); sig = \"\";\n  history.replaceState(null, \"\", \"#\" + code);\n  $(\"#code\").replaceChildren(...[...code].map((ch) => Object.assign(document.createElement(\"span\"), { textContent: ch })));\n  $(\"#list\").replaceChildren(); refresh();\n}\n\nasync function api(path, opts) {\n  const r = await fetch(`/api/${code}/${path}`, opts);\n  if (!r.ok) { let e = \"Something went wrong\"; try { e = (await r.json()).error || e; } catch {} throw new Error(e); }\n  return r;\n}\n\nasync function refresh() {\n  try {\n    const { items } = await (await api(\"items\")).json();\n    const s = items.map((i) => i.id).join();\n    if (s === sig) return; sig = s;\n    const list = $(\"#list\");\n    if (!items.length) { list.innerHTML = '<div class=\"empty\">Nothing here yet. Send some text or a file from any device.</div>'; return; }\n    list.replaceChildren(...items.map(row));\n  } catch (e) { say(e.message); }\n}\n\nfunction row(i) {\n  const el = document.createElement(\"div\"); el.className = \"item\";\n  const body = document.createElement(\"div\"); body.className = \"body\";\n  const acts = document.createElement(\"div\"); acts.className = \"acts\";\n  const meta = document.createElement(\"div\"); meta.className = \"meta\";\n  meta.textContent = `${i.kind === \"text\" ? \"Text\" : fmt(i.size)} \u00b7 ${ago(i.uploaded)}`;\n  if (i.kind === \"text\") {\n    const pre = document.createElement(\"pre\"); pre.textContent = \"Loading\u2026\"; body.append(pre, meta);\n    (textCache.has(i.id) ? Promise.resolve(textCache.get(i.id)) : api(\"file/\" + i.id).then((r) => r.text()))\n      .then((t) => { textCache.set(i.id, t); pre.textContent = t; }).catch(() => pre.textContent = \"(expired)\");\n    acts.append(btn(\"Copy\", async (b) => { await navigator.clipboard.writeText(textCache.get(i.id) || \"\"); b.textContent = \"Copied\"; setTimeout(() => b.textContent = \"Copy\", 1200); }));\n  } else {\n    const n = document.createElement(\"div\"); n.className = \"name\"; n.textContent = i.name; body.append(n, meta);\n    const a = document.createElement(\"a\"); a.href = `/api/${code}/file/${i.id}`; a.download = i.name; a.append(btn(\"Download\"));\n    acts.append(a);\n  }\n  const del = btn(\"Delete\", async () => { await api(\"file/\" + i.id, { method: \"DELETE\" }); sig = \"\"; refresh(); }); del.classList.add(\"danger\");\n  acts.append(del); el.append(body, acts); return el;\n}\n\nfunction btn(label, fn) { const b = document.createElement(\"button\"); b.textContent = label; if (fn) b.onclick = () => fn(b).catch((e) => say(e.message)); return b; }\n\n$(\"#sendText\").onclick = async () => {\n  const t = $(\"#text\").value; if (!t.trim()) return say(\"Type some text first.\");\n  try { await api(\"text\", { method: \"POST\", headers: { \"content-type\": \"application/json\" }, body: JSON.stringify({ text: t }) }); $(\"#text\").value = \"\"; say(\"\"); sig = \"\"; refresh(); }\n  catch (e) { say(e.message); }\n};\n\nfunction upload(file) {\n  return new Promise((res) => {\n    if (file.size > 25 * 1024 * 1024) { say(`${file.name} is larger than 25 MB.`); return res(); }\n    const x = new XMLHttpRequest(), bar = $(\"#bar\"), fill = bar.firstElementChild;\n    x.open(\"POST\", `/api/${code}/file?name=${encodeURIComponent(file.name)}`);\n    x.setRequestHeader(\"content-type\", file.type || \"application/octet-stream\");\n    bar.style.display = \"block\"; fill.style.width = \"0\";\n    x.upload.onprogress = (e) => { if (e.lengthComputable) fill.style.width = (e.loaded / e.total * 100) + \"%\"; };\n    x.onloadend = () => { bar.style.display = \"none\"; if (x.status >= 400) { try { say(JSON.parse(x.responseText).error); } catch { say(\"Upload failed.\"); } } res(); };\n    x.send(file);\n  });\n}\nasync function uploadAll(files) { say(\"\"); for (const f of files) await upload(f); sig = \"\"; refresh(); }\n\nconst drop = $(\"#drop\");\n$(\"#file\").onchange = (e) => { uploadAll([...e.target.files]); e.target.value = \"\"; };\ndrop.onkeydown = (e) => { if (e.key === \"Enter\" || e.key === \" \") { e.preventDefault(); $(\"#file\").click(); } };\n[\"dragenter\", \"dragover\"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add(\"over\"); }));\n[\"dragleave\", \"drop\"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove(\"over\"); }));\ndrop.addEventListener(\"drop\", (e) => uploadAll([...e.dataTransfer.files]));\n\nconst join = () => { const c = $(\"#join\").value.trim().toLowerCase(); if (!RE.test(c)) return say(\"Codes are 4 to 8 letters or numbers.\"); say(\"\"); $(\"#join\").value = \"\"; setCode(c); };\n$(\"#joinBtn\").onclick = join;\n$(\"#join\").onkeydown = (e) => { if (e.key === \"Enter\") join(); };\n$(\"#newBtn\").onclick = () => setCode(newCode());\n$(\"#linkBtn\").onclick = async (e) => { await navigator.clipboard.writeText(location.origin + \"/#\" + code); e.target.textContent = \"Link copied\"; setTimeout(() => e.target.textContent = \"Copy link\", 1400); };\naddEventListener(\"hashchange\", () => { const h = location.hash.slice(1).toLowerCase(); if (RE.test(h) && h !== code) setCode(h); });\n\nsetCode(RE.test(location.hash.slice(1).toLowerCase()) ? location.hash.slice(1) : newCode());\nsetInterval(() => { if (!document.hidden) refresh(); }, 5000);\n</script>\n</body>\n</html>\n";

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
