// AirForShare single-file Worker (Workers KV, free plan)
const HTML = "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\">\n<meta name=\"theme-color\" content=\"#14213D\">\n<link rel=\"manifest\" href=\"/manifest.webmanifest\">\n<link rel=\"apple-touch-icon\" href=\"/icon-192.png\">\n<title>AirForShare</title>\n<link rel=\"icon\" href=\"data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>\ud83d\udce1</text></svg>\">\n<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n<link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>\n<link href=\"https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Barlow+Condensed:wght@600;700&display=swap\" rel=\"stylesheet\">\n<script>\n(function(){var t;try{t=localStorage.getItem(\"afs-theme\")}catch(e){}\nif(!t)t=matchMedia(\"(prefers-color-scheme:dark)\").matches?\"dark\":\"light\";\ndocument.documentElement.dataset.theme=t;})();\n</script>\n<style>\n:root{\n  --display:\"Barlow Condensed\",\"Arial Narrow\",system-ui,sans-serif;\n  --body:\"Atkinson Hyperlegible\",system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;\n  --paper:#e8edf4;--surface:#ffffff;--ink:#13203a;--muted:#55637d;--line:#cbd4e2;\n  --own:#1f4bd8;--own-ink:#ffffff;--own-sub:rgba(255,255,255,.82);\n  --link:#1f4bd8;--fuse:#e8511a;--fuse-own:#ffb38f;--warn:#b93a0b;--danger:#b3261e;\n  --board:#14213d;--board-ink:#e6ecf8;--board-muted:#9aa9c6;--board-line:#2a3a5e;\n  --tile:#080d19;--tile-ink:#f2efe6;\n  color-scheme:light;\n}\nhtml[data-theme=dark]{\n  --paper:#0e1524;--surface:#18233b;--ink:#e6ecf8;--muted:#92a0ba;--line:#26334f;\n  --own:#2f5bff;--link:#9db4ff;--fuse:#ff7a45;--warn:#ff9366;--danger:#ff8a80;\n  --board:#0a101d;--board-line:#1d2944;--tile:#050911;\n  color-scheme:dark;\n}\n*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\nhtml,body{height:100%;margin:0}\nbody{background:var(--paper);color:var(--ink);font:16px/1.45 var(--body)}\nbutton,input,textarea{font:inherit;color:inherit}\nbutton{border:0;background:none;cursor:pointer}\n:focus-visible{outline:3px solid var(--own);outline-offset:2px}\n.board :focus-visible{outline-color:#9db4ff}\n\n.app{display:flex;flex-direction:column;height:100dvh}\n@media (min-width:860px){.app{flex-direction:row}}\n\n/* departure board */\n.board{background:var(--board);color:var(--board-ink);flex-shrink:0}\n.board-top{display:flex;align-items:center;gap:12px;padding:10px 12px;padding-top:calc(10px + env(safe-area-inset-top,0px))}\n.word{font:700 24px/1 var(--display);letter-spacing:.01em;margin-right:auto}\n#optBtn{padding:9px 12px;border-radius:8px;border:1px solid var(--board-line);font-size:14px}\n.board-more{display:none;padding:4px 16px 18px}\n.board.open .board-more{display:block}\n\n.tiles{container-type:inline-size;display:flex;gap:4px;perspective:700px;width:150px}\n.tiles span{position:relative;flex:1 1 0;min-width:0;max-width:64px;aspect-ratio:3/4;display:grid;place-items:center;\n  background:var(--tile);color:var(--tile-ink);border-radius:5px;\n  font:700 min(54px,calc(64cqw / var(--n)))/1 var(--display);\n  animation:flip .55s cubic-bezier(.2,.7,.2,1) both;animation-delay:calc(var(--i) * 70ms)}\n.tiles span::after{content:\"\";position:absolute;left:0;right:0;top:50%;height:1px;background:rgba(0,0,0,.7);box-shadow:0 1px 0 rgba(255,255,255,.07)}\n@keyframes flip{from{transform:rotateX(-90deg);opacity:0}to{transform:none;opacity:1}}\n@media (prefers-reduced-motion:reduce){.tiles span{animation:none}}\n\n.help{margin:6px 0 16px;color:var(--board-muted);font-size:14px}\n.acts{display:flex;gap:8px;margin-bottom:22px}\n.bbtn{flex:1;padding:10px 12px;border-radius:8px;border:1px solid var(--board-line);font-weight:700}\n.bbtn:hover{border-color:#9db4ff}\n.bbtn.solid{background:var(--board-ink);color:var(--board);border-color:var(--board-ink)}\n.joinf{display:flex;gap:8px;margin-bottom:22px}\n.joinf input{flex:1;min-width:0;padding:10px 12px;border-radius:8px;border:1px solid var(--board-line);background:transparent;color:var(--board-ink)}\n.joinf input::placeholder{color:var(--board-muted)}\n.joinf .bbtn{flex:0 0 auto}\n.note{margin:0 0 12px;color:var(--board-muted);font-size:13.5px}\n#themeBtn{color:var(--board-muted);text-decoration:underline;font-size:13.5px;padding:2px 0}\n\n@media (min-width:860px){\n  .board{width:340px;height:100dvh;overflow-y:auto;border-right:1px solid var(--board-line)}\n  .board-top{flex-direction:column;align-items:stretch;gap:26px;padding:30px 24px 0}\n  .word{font-size:32px;margin:0}\n  .tiles{width:100%;gap:6px}\n  #optBtn{display:none}\n  .board-more{display:block;padding:16px 24px 24px}\n}\n\n/* stage */\n.stage{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column}\n#bar{height:3px;display:none;background:var(--line)}\n#bar i{display:block;height:100%;width:0;background:var(--own)}\n#chat{position:relative;flex:1;overflow-y:auto;padding:16px max(14px,calc((100% - 760px) / 2)) 10px;display:flex;flex-direction:column;gap:6px}\n#chat.over{outline:3px dashed var(--own);outline-offset:-10px}\n#chat.over::after{content:\"Drop files to send\";position:absolute;inset:0;display:grid;place-items:center;font:700 28px var(--display);background:color-mix(in srgb,var(--paper) 82%,transparent);color:var(--own)}\n\n.empty{margin:auto;max-width:360px;text-align:center;color:var(--muted)}\n.empty h2{margin:0 0 6px;font:700 26px/1.1 var(--display);color:var(--ink)}\n.empty p{margin:0}\n\n.msg{display:flex}\n.msg.out{justify-content:flex-end}\n.b{position:relative;overflow:hidden;max-width:min(86%,560px);padding:8px 12px 12px;border-radius:14px 14px 14px 4px;background:var(--surface);border:1px solid var(--line)}\n.out .b{background:var(--own);color:var(--own-ink);border-color:var(--own);border-radius:14px 14px 4px 14px}\n.txt{white-space:pre-wrap;overflow-wrap:anywhere;margin:0}\n.file{display:flex;gap:12px;align-items:center;min-width:220px}\n.ext{flex-shrink:0;min-width:46px;height:52px;padding:0 6px;border-radius:6px;display:grid;place-items:center;background:var(--paper);font:700 17px var(--display);letter-spacing:.03em}\n.out .ext{background:rgba(255,255,255,.2)}\n.fn{font-weight:700;overflow-wrap:anywhere}\n.fs{font-size:13px;color:var(--muted)}\n.out .fs{color:var(--own-sub)}\n.foot{display:flex;gap:14px;align-items:baseline;justify-content:space-between;margin-top:6px;font-size:13px;color:var(--muted)}\n.out .foot{color:var(--own-sub)}\n.fa{display:flex;gap:12px}\n.lnk{padding:2px 0;font-size:13px;font-weight:700;color:inherit;text-decoration:underline;text-underline-offset:2px}\na.lnk{color:var(--link)}\n.out a.lnk{color:var(--own-ink)}\n.lnk.del:hover{color:var(--danger)}\n.out .lnk.del:hover{color:#ffd2cc}\n.meta{display:flex;gap:10px;white-space:nowrap}\n.meta .left.low{color:var(--warn);font-weight:700}\n.out .meta .left.low{color:var(--fuse-own)}\n.fuse{position:absolute;left:0;right:0;bottom:0;height:4px;background:rgba(127,127,127,.18)}\n.fuse i{display:block;height:100%;width:calc(var(--f,1) * 100%);background:var(--fuse);transition:width 2s linear}\n.out .fuse i{background:var(--fuse-own)}\n\n.comp{padding:8px 12px;padding-bottom:calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--line);background:var(--paper)}\n.comp-in{max-width:760px;margin:0 auto;display:flex;gap:8px;align-items:flex-end}\n.comp textarea{flex:1;min-width:0;resize:none;max-height:140px;height:46px;padding:11px 16px;border:1px solid var(--line);border-radius:23px;background:var(--surface);line-height:1.3}\n.attach{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;flex-shrink:0;color:var(--muted);border:1px solid var(--line);background:var(--surface)}\n.attach:hover{color:var(--own);border-color:var(--own)}\n.attach svg{width:22px;height:22px;fill:currentColor}\n.send{height:46px;padding:0 22px;border-radius:23px;background:var(--own);color:var(--own-ink);font-weight:700}\n.send:hover{filter:brightness(1.1)}\n\n#toast{position:fixed;left:50%;bottom:92px;transform:translateX(-50%);background:var(--ink);color:var(--paper);padding:9px 16px;border-radius:8px;font-size:14px;display:none;max-width:90%;text-align:center;z-index:9}\n</style>\n</head>\n<body>\n<div class=\"app\">\n  <aside class=\"board\" id=\"board\">\n    <div class=\"board-top\">\n      <div class=\"word\">AirForShare</div>\n      <div class=\"tiles\" id=\"tiles\" aria-live=\"polite\"></div>\n      <button id=\"optBtn\" aria-expanded=\"false\" aria-controls=\"more\">Options</button>\n    </div>\n    <div class=\"board-more\" id=\"more\">\n      <p class=\"help\">Enter this code on your other device, or send it the link.</p>\n      <div class=\"acts\">\n        <button class=\"bbtn solid\" id=\"copyBtn\">Copy link</button>\n        <button class=\"bbtn\" id=\"newBtn\">New code</button>\n      </div>\n      <form class=\"joinf\" id=\"joinForm\">\n        <input id=\"join\" placeholder=\"Join with a code\" maxlength=\"8\" autocomplete=\"off\" aria-label=\"Room code to join\">\n        <button class=\"bbtn\" type=\"submit\">Join</button>\n      </form>\n      <p class=\"note\">Messages and files are deleted 30 minutes after they're sent. Files can be up to 25 MB.</p>\n      <button id=\"themeBtn\"></button>\n    </div>\n  </aside>\n\n  <section class=\"stage\">\n    <div id=\"bar\"><i></i></div>\n    <main id=\"chat\" aria-live=\"polite\"></main>\n    <div class=\"comp\">\n      <div class=\"comp-in\">\n        <button class=\"attach\" id=\"attach\" aria-label=\"Attach files\"><svg viewBox=\"0 0 24 24\"><path d=\"M16.5 6.5v9.8a4.5 4.5 0 0 1-9 0V5.8a3 3 0 0 1 6 0v9.5a1.5 1.5 0 0 1-3 0V7h-1.5v8.3a3 3 0 0 0 6 0V5.8a4.5 4.5 0 0 0-9 0v10.5a6 6 0 0 0 12 0V6.5z\"/></svg></button>\n        <input type=\"file\" id=\"file\" multiple hidden>\n        <textarea id=\"text\" rows=\"1\" placeholder=\"Type a message\" aria-label=\"Message\"></textarea>\n        <button class=\"send\" id=\"send\">Send</button>\n      </div>\n    </div>\n  </section>\n</div>\n<div id=\"toast\" role=\"status\"></div>\n\n<script>\nconst $ = (s) => document.querySelector(s);\nconst RE = /^[a-z0-9]{4,8}$/;\nconst MAX = 25 * 1024 * 1024;\nlet code = \"\", sig = \"\", ttl = 30 * 60 * 1000, skew = 0;\nconst textCache = new Map();\nconst mine = (() => { try { return new Set(JSON.parse(localStorage.getItem(\"afs-mine\") || \"[]\")); } catch { return new Set(); } })();\nconst remember = (id) => { mine.add(id); try { localStorage.setItem(\"afs-mine\", JSON.stringify([...mine].slice(-300))); } catch {} };\n\nconst newCode = () => String(crypto.getRandomValues(new Uint32Array(1))[0] % 100000).padStart(5, \"0\");\nconst fmt = (n) => n < 1024 ? n + \" B\" : n < 1048576 ? (n / 1024).toFixed(1) + \" KB\" : (n / 1048576).toFixed(1) + \" MB\";\nconst hhmm = (t) => new Date(t).toLocaleTimeString([], { hour: \"2-digit\", minute: \"2-digit\" });\nconst el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };\nlet toastT;\nconst say = (t) => { const n = $(\"#toast\"); clearTimeout(toastT); if (!t) { n.style.display = \"none\"; return; } n.textContent = t; n.style.display = \"block\"; toastT = setTimeout(() => n.style.display = \"none\", 3500); };\nconst nearBottom = () => { const c = $(\"#chat\"); return c.scrollHeight - c.scrollTop - c.clientHeight < 140; };\nconst toBottom = () => { const c = $(\"#chat\"); c.scrollTop = c.scrollHeight; };\n\n/* theme */\nconst root = document.documentElement;\nconst paintTheme = () => { $(\"#themeBtn\").textContent = root.dataset.theme === \"dark\" ? \"Use light theme\" : \"Use dark theme\"; };\n$(\"#themeBtn\").onclick = () => { const t = root.dataset.theme === \"dark\" ? \"light\" : \"dark\"; root.dataset.theme = t; try { localStorage.setItem(\"afs-theme\", t); } catch {} paintTheme(); };\npaintTheme();\n\n/* room */\nasync function copyLink() {\n  try { await navigator.clipboard.writeText(location.origin + \"/#\" + code); say(\"Link copied\"); }\n  catch { say(\"Could not copy the link. Copy it from the address bar.\"); }\n}\nfunction setCode(c) {\n  code = c.toLowerCase(); sig = \"\";\n  try { localStorage.setItem(\"afs-room\", code); } catch {}\n  history.replaceState(null, \"\", \"#\" + code);\n  const t = $(\"#tiles\"); t.style.setProperty(\"--n\", code.length);\n  t.setAttribute(\"aria-label\", \"Room code \" + code);\n  t.replaceChildren(...[...code].map((ch, i) => { const s = el(\"span\", \"\", ch); s.style.setProperty(\"--i\", i); return s; }));\n  $(\"#chat\").replaceChildren();\n  refresh(true);\n}\n\nasync function api(path, opts) {\n  const r = await fetch(`/api/${code}/${path}`, opts);\n  if (!r.ok) { let e = \"Something went wrong\"; try { e = (await r.json()).error || e; } catch {} throw new Error(e); }\n  return r;\n}\n\nasync function refresh(force) {\n  try {\n    const data = await (await api(\"items\")).json();\n    const items = data.items;\n    if (data.ttlMs) ttl = data.ttlMs;\n    if (data.now) skew = data.now - Date.now();\n    const s = items.map((i) => i.id).join();\n    if (s === sig && !force) return;\n    const stick = nearBottom() || !sig || (items[0] && mine.has(items[0].id));\n    sig = s;\n    if (!items.length) {\n      const e = el(\"div\", \"empty\"); e.append(el(\"h2\", \"\", \"Nothing shared yet\"), el(\"p\", \"\", \"Type a message or drop a file here. Anyone with this code can see it until it's deleted.\"));\n      $(\"#chat\").replaceChildren(e);\n    } else {\n      $(\"#chat\").replaceChildren(...items.slice().reverse().map((i) => bubble(i, () => { if (stick) toBottom(); })));\n      tick();\n    }\n    if (stick) toBottom();\n  } catch (e) { say(e.message); }\n}\n\nfunction lnk(label, fn, cls) { const b = el(\"button\", \"lnk \" + (cls || \"\"), label); b.onclick = () => fn(b).catch((e) => say(e.message)); return b; }\nconst extOf = (n) => { const m = /\\.([a-z0-9]{1,4})$/i.exec(n); return m ? m[1].toUpperCase() : \"FILE\"; };\n\nfunction bubble(i, onLoad) {\n  const row = el(\"div\", \"msg \" + (mine.has(i.id) ? \"out\" : \"in\"));\n  const b = el(\"div\", \"b\"); b.dataset.up = i.uploaded;\n  const foot = el(\"div\", \"foot\"), fa = el(\"div\", \"fa\"), meta = el(\"div\", \"meta\");\n  if (i.kind === \"text\") {\n    const p = el(\"p\", \"txt\", \"\u2026\"); b.append(p);\n    (textCache.has(i.id) ? Promise.resolve(textCache.get(i.id)) : api(\"file/\" + i.id).then((r) => r.text()))\n      .then((t) => { textCache.set(i.id, t); p.textContent = t; onLoad(); })\n      .catch(() => p.textContent = \"This message was deleted.\");\n    fa.append(lnk(\"Copy\", async (btn) => { await navigator.clipboard.writeText(textCache.get(i.id) || \"\"); btn.textContent = \"Copied\"; setTimeout(() => btn.textContent = \"Copy\", 1200); }));\n  } else {\n    const f = el(\"div\", \"file\"), d = el(\"div\");\n    d.append(el(\"div\", \"fn\", i.name), el(\"div\", \"fs\", fmt(i.size)));\n    f.append(el(\"div\", \"ext\", extOf(i.name)), d); b.append(f);\n    const a = el(\"a\", \"lnk\", \"Download\"); a.href = `/api/${code}/file/${i.id}`; a.download = i.name;\n    fa.append(a);\n  }\n  fa.append(lnk(\"Delete\", async () => { await api(\"file/\" + i.id, { method: \"DELETE\" }); sig = \"\"; refresh(); }, \"del\"));\n  meta.append(el(\"span\", \"\", hhmm(i.uploaded)), el(\"span\", \"left\"));\n  foot.append(fa, meta);\n  const fuse = el(\"div\", \"fuse\"); fuse.append(el(\"i\"));\n  b.append(foot, fuse); row.append(b); return row;\n}\n\n/* expiry fuse: shrinks as the item nears deletion */\nfunction tick() {\n  const now = Date.now() + skew;\n  document.querySelectorAll(\".b[data-up]\").forEach((b) => {\n    const left = ttl - (now - Number(b.dataset.up));\n    b.style.setProperty(\"--f\", Math.max(0, Math.min(1, left / ttl)));\n    const l = b.querySelector(\".left\");\n    l.textContent = left <= 0 ? \"Expired\" : Math.max(1, Math.ceil(left / 60000)) + \" min left\";\n    l.classList.toggle(\"low\", left < 5 * 60000);\n  });\n}\nsetInterval(tick, 15000);\n\nasync function sendText() {\n  const t = ta.value;\n  if (!t.trim()) return;\n  try {\n    const r = await api(\"text\", { method: \"POST\", headers: { \"content-type\": \"application/json\" }, body: JSON.stringify({ text: t }) });\n    remember((await r.json()).id);\n    ta.value = \"\"; grow(); sig = \"\"; await refresh(); toBottom();\n  } catch (e) { say(e.message); }\n}\n\nfunction upload(file) {\n  return new Promise((res) => {\n    if (file.size > MAX) { say(`${file.name} is over 25 MB. Choose a smaller file.`); return res(); }\n    const x = new XMLHttpRequest(), bar = $(\"#bar\"), fill = bar.firstElementChild;\n    x.open(\"POST\", `/api/${code}/file?name=${encodeURIComponent(file.name)}`);\n    x.setRequestHeader(\"content-type\", file.type || \"application/octet-stream\");\n    bar.style.display = \"block\"; fill.style.width = \"0\";\n    x.upload.onprogress = (e) => { if (e.lengthComputable) fill.style.width = (e.loaded / e.total * 100) + \"%\"; };\n    x.onloadend = () => {\n      bar.style.display = \"none\";\n      if (x.status >= 400) { try { say(JSON.parse(x.responseText).error); } catch { say(\"Upload failed. Try again.\"); } }\n      else { try { remember(JSON.parse(x.responseText).id); } catch {} }\n      res();\n    };\n    x.send(file);\n  });\n}\nasync function uploadAll(files) { for (const f of files) await upload(f); sig = \"\"; await refresh(); toBottom(); }\n\nconst ta = $(\"#text\");\nfunction grow() { ta.style.height = \"auto\"; ta.style.height = Math.min(ta.scrollHeight, 140) + \"px\"; }\nta.addEventListener(\"input\", grow);\nta.addEventListener(\"keydown\", (e) => { if (e.key === \"Enter\" && !e.shiftKey && matchMedia(\"(pointer:fine)\").matches) { e.preventDefault(); sendText(); } });\nta.addEventListener(\"paste\", (e) => { const fs = [...(e.clipboardData?.files || [])]; if (fs.length) { e.preventDefault(); uploadAll(fs); } });\n$(\"#send\").onclick = sendText;\n$(\"#attach\").onclick = () => $(\"#file\").click();\n$(\"#file\").onchange = (e) => { uploadAll([...e.target.files]); e.target.value = \"\"; };\n$(\"#copyBtn\").onclick = copyLink;\n$(\"#newBtn\").onclick = () => { $(\"#board\").classList.remove(\"open\"); setCode(newCode()); };\n$(\"#optBtn\").onclick = (e) => { const o = $(\"#board\").classList.toggle(\"open\"); e.currentTarget.setAttribute(\"aria-expanded\", o); };\n\nconst chat = $(\"#chat\");\n[\"dragenter\", \"dragover\"].forEach((ev) => chat.addEventListener(ev, (e) => { e.preventDefault(); chat.classList.add(\"over\"); }));\n[\"dragleave\", \"drop\"].forEach((ev) => chat.addEventListener(ev, (e) => { e.preventDefault(); chat.classList.remove(\"over\"); }));\nchat.addEventListener(\"drop\", (e) => uploadAll([...e.dataTransfer.files]));\n\n$(\"#joinForm\").onsubmit = (e) => {\n  e.preventDefault();\n  const c = $(\"#join\").value.trim().toLowerCase();\n  if (!RE.test(c)) return say(\"Codes use 4 to 8 letters or numbers.\");\n  $(\"#join\").value = \"\"; $(\"#board\").classList.remove(\"open\"); setCode(c);\n};\naddEventListener(\"hashchange\", () => { const h = location.hash.slice(1).toLowerCase(); if (RE.test(h) && h !== code) setCode(h); });\n\nconst saved = (() => { try { return localStorage.getItem(\"afs-room\") || \"\"; } catch { return \"\"; } })();\nsetCode(RE.test(location.hash.slice(1).toLowerCase()) ? location.hash.slice(1) : RE.test(saved) ? saved : newCode());\nsetInterval(() => { if (!document.hidden) refresh(); }, 5000);\n\n/* installed app: files and text shared from other apps arrive here */\nasync function takeShared() {\n  if (!/[?&]shared=1/.test(location.search)) return;\n  history.replaceState(null, \"\", location.pathname + \"#\" + code);\n  try {\n    const c = await caches.open(\"afs-share\"), keys = await c.keys(), files = [];\n    let text = \"\";\n    for (const k of keys) {\n      const r = await c.match(k);\n      if (k.url.endsWith(\"/_shared/text\")) text = await r.text();\n      else files.push(new File([await r.blob()], decodeURIComponent(r.headers.get(\"x-name\") || \"file\"), { type: r.headers.get(\"content-type\") || \"\" }));\n    }\n    for (const k of keys) await c.delete(k);\n    if (text) { ta.value = text; grow(); ta.focus(); }\n    if (files.length) { say(files.length > 1 ? `Sending ${files.length} files` : \"Sending file\"); await uploadAll(files); say(files.length > 1 ? \"Files sent\" : \"File sent\"); }\n  } catch { say(\"Could not read the shared files. Share them again.\"); }\n}\ntakeShared();\nif (\"serviceWorker\" in navigator) navigator.serviceWorker.register(\"/sw.js\").catch(() => {});\n</script>\n</body>\n</html>\n";

// PWA files: manifest (with share target), service worker, icons.
const MANIFEST = "{\"id\": \"/\", \"name\": \"AirForShare\", \"short_name\": \"AirForShare\", \"description\": \"Share text and files between your devices\", \"start_url\": \"/\", \"scope\": \"/\", \"display\": \"standalone\", \"background_color\": \"#14213d\", \"theme_color\": \"#14213d\", \"icons\": [{\"src\": \"/icon-192.png\", \"sizes\": \"192x192\", \"type\": \"image/png\", \"purpose\": \"any\"}, {\"src\": \"/icon-512.png\", \"sizes\": \"512x512\", \"type\": \"image/png\", \"purpose\": \"any\"}, {\"src\": \"/icon-512.png\", \"sizes\": \"512x512\", \"type\": \"image/png\", \"purpose\": \"maskable\"}], \"share_target\": {\"action\": \"/share-target\", \"method\": \"POST\", \"enctype\": \"multipart/form-data\", \"params\": {\"title\": \"title\", \"text\": \"text\", \"url\": \"url\", \"files\": [{\"name\": \"files\", \"accept\": [\"*/*\"]}]}}}";
const SW = "// AirForShare service worker: receives files/text shared from other apps (Android share sheet).\nself.addEventListener(\"install\", () => self.skipWaiting());\nself.addEventListener(\"activate\", (e) => e.waitUntil(self.clients.claim()));\nself.addEventListener(\"fetch\", (e) => {\n  const u = new URL(e.request.url);\n  if (e.request.method !== \"POST\" || u.pathname !== \"/share-target\") return;\n  e.respondWith((async () => {\n    try {\n      const fd = await e.request.formData();\n      const cache = await caches.open(\"afs-share\");\n      for (const k of await cache.keys()) await cache.delete(k);\n      let n = 0;\n      for (const f of fd.getAll(\"files\")) {\n        if (typeof f === \"string\" || !f.size) continue;\n        await cache.put(\"/_shared/\" + n++, new Response(f, {\n          headers: { \"x-name\": encodeURIComponent(f.name), \"content-type\": f.type || \"application/octet-stream\" },\n        }));\n      }\n      const text = [\"title\", \"text\", \"url\"].map((k) => fd.get(k)).filter((v) => typeof v === \"string\" && v).join(\"\\n\");\n      if (text) await cache.put(\"/_shared/text\", new Response(text, { headers: { \"content-type\": \"text/plain\" } }));\n    } catch (err) {}\n    return Response.redirect(self.location.origin + \"/?shared=1\", 303);\n  })());\n});\n";
const ICON192 = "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";
const ICON512 = "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAIAAAB7GkOtAAAQAElEQVR4nOzda7Bd5X3f8Wefi3R0JCGQZYeYGgMGm6SU2OA7YOMAugBGXNy0kzedzqTTmb5pO21fdjrJtJ3pi2Y67au+SCaXmUycycVYXHQ750hCSEKAJZw4FhgBAzEXW0LSkZCOzmXvLPkkGccEReec/ay9nv3/fMajEZfxC7TO/u7123utNbTu2jsSAPEMJABCEgCAoAQAICgBAAhKAACCEgCAoAQAICgBAAhKAACCEgCAoAQAICgBAAhKAACCEgCAoAQAICgBAAhKAACCEgCAoAQAICgBAAhKAACCEgCAoAQAICgBAAhKAACCEgCAoAQAICgBAAhKAACCEgCAoAQAICgBAAhKAACCEgCAoAQAICgBAAhKAACCEgCAoAQAICgBAAhKAACCEgCAoAQAICgBAAhKAACCEgCAoAQAICgBAAhKAACCEgCAoAQAICgBAAhKAACCEgCAoAQAICgBAAhKAACCEgCAoAQAICgBAAhKAACCEgCAoAQAICgBAAhKAACCEgCAoAQAICgBAAhKAACCEgCAoAQAICgBAAhKAACCEgCAoAQAICgBAAhKAACCEgCAoAQAICgBAAhKAACCEgCAoAQAICgBAAhKAACCEgCAoAQAICgBAAhKAACCEgCAoAQAICgBAAhKAACCEgCAoAQAICgBAAhKAACCEgCAoAQAICgBAAhKAACCEgCAoAQAICgBAAhKAACCEgCAoAQAIKihRDDtuZnZ6feqX6vftdtznc5cmv+VSFqtwTQwWP06MHDhNwODw0PLVla/JiIRgBA61Qv8zNTc9NnZ6TOd9kwivAvJn5vrVG8I/vbvTL93rDVQZWDV4LLRweGRVquV6HcC0Oc67fb02Xdnzk9Wv0twUdWbg5mpE9X/qjODoeWrh0evuHB+QP8SgL7VqX6az01Wr/4/9SYPLslPzhhPzkxNLhu9YnjFmlbLh4X9SQD6UDX4zE6dnj53vNO27LMU1enj8aoEw6MfGl6+2ijUfwSg31Sf605Nvt2ePZegG6q3EdNnflS9pRi57EqLUJ9xZtdX5manz538K6/+dF11UP3k0PINgr4iAP1jdvq9cyff8CUfMqkOrbOn3qgOs0S/EIA+MX3u1LlTb1Y/pAny6bSrw6w62BJ9wWcA/aD6gZx+78c+o6MG1WFWHWzVb5atWJMonDOA4s3OnD1/5scJalQdctWBlyicAJStPXt+6tTb3vpTs+qQqw68uTkfOJVNAArWbs+dO/2267zokfbU5Ftt15qUTABK1el0pk6/0/EWjN7pzE1PnX67OhQTZRKAUs1OnW4bYem19sy56lBMlEkAilS95zp/7t0EDVAdik4CCiUARbrwnqs9m6AJ2rNOAgolAOXptNve/tMoTgIKJQDlmZma9PafZmnPXjgsKY0AlGfmvAvxaZyZKYdleQSgMNU7LV/9pIHas+ddF1YcASiM6+9pplarNTft4CyMABTGzXhpLAdncQSgJO32nDdZNFZ1cLozRFkEoCTVD5j7vtFY1cHpDUpZBKAk1edsCRrMIVoWD4QpSafj6/80mkO0LAJQknbbnZ9pNIdoWQSgJB0XANNwHR8Cl0QASiIANJxDtCw+BC5Jp+P8mkbzNdCyOAMoia+A0nAO0bI4AwAISgAAghIAgKAEACAoAQAISgAAghIAgKAEACAoAQAISgAAghIAgKAEACAoAQAISgAAghIAgKAEACAoAQAISgAAghIAgKAEACAoAQAISgAAghIAgKAEACAoAQAISgAAghIAgKAEACAoAQAISgAAghIAgKAEACAoAQAISgAAghIAgKAEACAoAQAIaihByW6+6carPnpl6oXJ02ee3v9cgmIJAGX7f7/5679w4/WpF6ampm66dUOVgQRlMgFRsE/ecG2vXv0rIyMjD9x/T4JiCQAFe+She1NP3bv+zgTFEgAKtvHur6Seuv22z162elWCMgkApert/jPPCkTRBIBSfePhHu8/8+7d8LUEZRIASrXhrh7vP/Nu//KtViAKJQAUqQn7zzwrEOUSAIrUkP1nnhWIQgkARWrI/jPPCkShBIDyNGf/mVetQJu/vj5BaQSA8jRq/5m3yRVhFEgAKE+j9p95ViBKJAAUpmn7zzwrECUSAArTwP1nnhWI4ggAhdl491dTI1mBKI4AUJJq/7nxU59IjWQFojgCQEn++cP3pQZzRRhlEQBKsqHX93++uNu+dIsViIIIAMVo8v4zzwpEWQSAYjR8/5lnBaIgAkAxGr7/zLMCURABoAzN33/mVSvQgw9YgSiDAFCGIvafeZvWW4EogwBQhiL2n3lWIEohABSglP1nnhWIUggABSho/5lnBaIIAkABNt7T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";
const bin = (b64) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));

// AirForShare API on Workers KV (free plan, no card needed).
// Per room: index key "i:<code>" (JSON list) + one key per item "f:<code>:<id>". Everything auto-expires in 30 minutes.
const TTL_S = 30 * 60;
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

// ===== AirForShare add-on: file preview + PDF viewer. Paste above "export default". =====
const VIEWER = String.raw`
<style>
#viewer{width:100vw;max-width:100vw;height:100dvh;max-height:100dvh;margin:0;padding:0;border:0;background:var(--paper);color:var(--ink)}
#viewer[open]{display:flex;flex-direction:column}
.vtop{display:flex;gap:8px;align-items:center;padding:10px 12px;padding-top:calc(10px + env(safe-area-inset-top,0px));background:var(--board);color:var(--board-ink)}
#vname{flex:1;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-weight:700}
.vtop button,.vtop a{padding:8px 12px;border-radius:8px;border:1px solid var(--board-line);color:inherit;text-decoration:none;font-size:14px}
#vbody{flex:1;min-height:0;overflow:auto;padding:12px;text-align:center}
#vbody canvas{display:block;margin:0 auto 12px;background:#fff}
#vbody img,#vbody video{max-width:100%;max-height:100%}
#vbody audio{width:100%;max-width:520px}
</style>
<dialog id="viewer" aria-labelledby="vname">
  <div class="vtop"><span id="vname"></span><button id="zoomOut" aria-label="Zoom out">−</button><button id="zoomIn" aria-label="Zoom in">+</button><a id="vdl">Download</a><button id="vclose">Close</button></div>
  <div id="vbody"></div>
</dialog>
<script>
const PDFJS = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/";
const kindOf = (n) => /\.pdf$/i.test(n) ? "pdf" : /\.(png|jpe?g|gif|webp|bmp|avif)$/i.test(n) ? "img" : /\.(mp4|webm|mov|m4v)$/i.test(n) ? "video" : /\.(mp3|wav|m4a|ogg|aac|flac)$/i.test(n) ? "audio" : "";
let pdf = null, task = null, zoom = 1, io = null, view = 0;

function drawPdf() {
  const box = $("#vbody"), doc = pdf, v = view;
  if (io) io.disconnect();
  io = new IntersectionObserver((list) => list.forEach(async (en) => {
    if (!en.isIntersecting) return;
    const c = en.target; io.unobserve(c);
    try {
      const page = await doc.getPage(Number(c.dataset.p));
      if (v !== view) return;
      const base = page.getViewport({ scale: 1 });
      const vp = page.getViewport({ scale: parseFloat(c.style.width) / base.width * Math.min(devicePixelRatio || 1, 2) });
      c.width = vp.width; c.height = vp.height; c.style.aspectRatio = base.width + "/" + base.height;
      await page.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise;
    } catch {}
  }), { root: box, rootMargin: "300px" });
  const width = Math.min(box.clientWidth - 24, 900) * zoom;
  box.replaceChildren(...Array.from({ length: doc.numPages }, (_, i) => {
    const c = el("canvas"); c.dataset.p = i + 1; c.style.width = width + "px"; c.style.aspectRatio = "0.707"; return c;
  }));
  box.querySelectorAll("canvas").forEach((c) => io.observe(c));
}

async function openViewer(item) {
  const url = "/api/" + code + "/file/" + item.id, kind = kindOf(item.name), box = $("#vbody"), v = ++view;
  $("#vname").textContent = item.name;
  $("#vdl").href = url; $("#vdl").download = item.name;
  $("#zoomIn").hidden = $("#zoomOut").hidden = kind !== "pdf";
  box.replaceChildren(el("p", "", "Loading…"));
  $("#viewer").showModal();
  const fail = () => { if (v === view) box.replaceChildren(el("p", "", "Can't preview this file. Use Download instead.")); };
  if (kind !== "pdf") {
    const m = el(kind); m.onerror = fail;
    if (kind === "img") m.alt = item.name; else { m.controls = true; m.playsInline = true; }
    m.src = url; box.replaceChildren(m); return;
  }
  try {
    const lib = await import(PDFJS + "pdf.min.mjs");
    lib.GlobalWorkerOptions.workerSrc = PDFJS + "pdf.worker.min.mjs";
    const data = await (await api("file/" + item.id)).arrayBuffer();
    if (v !== view) return;
    task = lib.getDocument({ data, isEvalSupported: false });
    const doc = await task.promise;
    if (v !== view) return;
    pdf = doc; zoom = 1; drawPdf();
  } catch { fail(); }
}

$("#viewer").addEventListener("close", () => { view++; if (io) io.disconnect(); if (task) task.destroy(); task = pdf = null; $("#vbody").replaceChildren(); });
$("#vclose").onclick = () => $("#viewer").close();
const setZoom = (f) => { if (!pdf) return; zoom = Math.max(0.5, Math.min(3, zoom * f)); view++; drawPdf(); };
$("#zoomIn").onclick = () => setZoom(1.25);
$("#zoomOut").onclick = () => setZoom(0.8);

// add a View button to previewable files
const baseBubble = bubble;
bubble = (i, onLoad) => {
  const row = baseBubble(i, onLoad);
  if (i.kind !== "text" && kindOf(i.name)) {
    const b = el("button", "lnk", "View"); b.onclick = () => openViewer(i);
    row.querySelector(".fa").prepend(b);
  }
  return row;
};
</script>
`;

// Range support so video/audio can play and seek (iPhone needs this).
function ranged(req, value, headers, metadata) {
  if (metadata?.kind === "text") return new Response(value, { headers });
  headers.set("accept-ranges", "bytes");
  const r = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get("range") || "");
  if (!r || (!r[1] && !r[2])) return new Response(value, { headers });
  const total = value.byteLength;
  const start = r[1] ? Number(r[1]) : Math.max(0, total - Number(r[2]));
  const end = r[1] && r[2] ? Math.min(Number(r[2]), total - 1) : total - 1;
  if (start > end) return new Response(null, { status: 416, headers: { "content-range": "bytes */" + total } });
  headers.set("content-range", "bytes " + start + "-" + end + "/" + total);
  headers.set("content-length", String(end - start + 1));
  return new Response(value.slice(start, end + 1), { status: 206, headers });
}
// ===== end add-on =====

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const png = { "content-type": "image/png", "cache-control": "public, max-age=86400" };
    if (req.method === "GET") {
      if (url.pathname === "/manifest.webmanifest") return new Response(MANIFEST, { headers: { "content-type": "application/manifest+json", "cache-control": "no-cache" } });
      if (url.pathname === "/sw.js") return new Response(SW, { headers: { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-cache" } });
      if (url.pathname === "/icon-192.png") return new Response(bin(ICON192), { headers: png });
      if (url.pathname === "/icon-512.png") return new Response(bin(ICON512), { headers: png });
    }
    // Fallback if the service worker has not taken over yet: just open the app.
    if (url.pathname === "/share-target") return Response.redirect(url.origin + "/", 303);
    const m = url.pathname.match(/^\/api\/([a-z0-9]{4,8})\/(items|text|file)(?:\/([a-z0-9-]+))?$/i);
    if (!m) {
      if (url.pathname.startsWith("/api/")) return json({ error: "Not found" }, 404);
      return new Response(HTML.replace("</body>", () => VIEWER + "</body>"), { headers: { "content-type": "text/html; charset=utf-8" } });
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
      return json({ items, ttlMs: TTL_MS, now: Date.now() });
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
      return ranged(req, value, headers, metadata);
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
