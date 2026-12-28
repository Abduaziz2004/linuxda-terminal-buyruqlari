(() => {
  const $ = (s) => document.querySelector(s);
  const LEVEL = { safe: "Xavfsiz", care: "Ehtiyot bo'ling", danger: "Xavfli" };
  const esc = (s) => s.replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
  const plain = (html) => html.replace(/<[^>]+>/g, "");
  const norm = (s) => s.toLowerCase().replace(/[‘’`ʻʼ]/g, "'");

  const all = CATEGORIES.flatMap((cat) => cat.items.map((it) => ({ ...it, cat })));
  all.forEach((it) => { it.hay = norm([it.c, plain(it.d), plain(it.a || ""), it.t || "", it.cat.name].join(" ")); });

  // ---------- Statistika ----------
  const countUp = (el, n) => {
    let i = 0; const step = Math.max(1, Math.round(n / 30));
    const t = setInterval(() => { i = Math.min(n, i + step); el.textContent = i; if (i >= n) clearInterval(t); }, 25);
  };
  countUp($("#stat-count"), all.length);
  countUp($("#stat-cats"), CATEGORIES.length);

  // ---------- Bo'lim tugmalari ----------
  let activeCat = "all";
  const chips = $("#chips");
  const mkChip = (id, label) => {
    const b = document.createElement("button");
    b.className = "chip" + (id === activeCat ? " on" : "");
    b.textContent = label; b.dataset.id = id;
    b.onclick = () => {
      activeCat = id;
      chips.querySelectorAll(".chip").forEach((c) => c.classList.toggle("on", c.dataset.id === id));
      render();
    };
    chips.appendChild(b);
  };
  mkChip("all", "Hammasi");
  CATEGORIES.forEach((c) => mkChip(c.id, `${c.icon} ${c.name}`));

  // ---------- Kartochkalar ----------
  const hl = (text, q) => {
    const safe = esc(text);
    if (!q) return safe;
    const i = norm(text).indexOf(q);
    if (i < 0) return safe;
    return esc(text.slice(0, i)) + "<mark>" + esc(text.slice(i, i + q.length)) + "</mark>" + esc(text.slice(i + q.length));
  };

  const card = (it, q) => `
    <article class="card ${it.l}">
      <div class="cmd"><code>${hl(it.c, q)}</code><button class="copy" data-cmd="${esc(it.c)}" title="Nusxalash">📋 nusxa</button></div>
      <p class="desc">${it.d}</p>
      ${it.a ? `<p class="analogy">${it.a}</p>` : ""}
      ${it.w ? `<p class="warn">⚠️ ${it.w}</p>` : ""}
      ${it.o ? `<details><summary>Natija qanday ko'rinadi?</summary><pre>${esc(it.o)}</pre></details>` : ""}
      <span class="lvl ${it.l}" style="font-size:12px">● ${LEVEL[it.l]}</span>
    </article>`;

  const render = () => {
    const q = norm($("#q").value.trim());
    let html = "", shown = 0;
    for (const cat of CATEGORIES) {
      if (activeCat !== "all" && cat.id !== activeCat) continue;
      const items = all.filter((it) => it.cat === cat && (!q || it.hay.includes(q)));
      if (!items.length) continue;
      shown += items.length;
      html += `<section class="cat" id="${cat.id}">
        <div class="cat-head"><h2>${cat.icon} ${cat.name}</h2><span class="n">${items.length} ta</span></div>
        <p class="cat-intro">${cat.intro}</p>
        <div class="grid">${items.map((it) => card(it, q)).join("")}</div>
      </section>`;
    }
    $("#list").innerHTML = html;
    $("#empty").hidden = shown > 0;
  };

  $("#q").addEventListener("input", render);
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== $("#q")) { e.preventDefault(); $("#q").focus(); }
    if (e.key === "Escape" && document.activeElement === $("#q")) { $("#q").value = ""; render(); $("#q").blur(); }
  });

  // ---------- Nusxalash ----------
  const toast = (msg) => {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast.timer); toast.timer = setTimeout(() => t.classList.remove("show"), 1400);
  };
  const copyText = async (text) => {
    try { await navigator.clipboard.writeText(text); }
    catch {
      const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta);
      ta.select(); document.execCommand("copy"); ta.remove();
    }
  };
  document.addEventListener("click", async (e) => {
    const b = e.target.closest(".copy");
    if (!b) return;
    await copyText(b.dataset.cmd);
    toast("Nusxalandi ✓  Terminalga Ctrl+Shift+V bilan qo'ying");
  });

  // ---------- Terminal animatsiyasi ----------
  const demo = $("#demo");
  const script = [
    ["uptime", " 13:42  up 15 min,  load average: 0.33, 0.59, 0.46", "# kompyuter bemalol ishlayapti 😌"],
    ["free -h", "Mem:   7.0Gi  used 2.4Gi  available 4.6Gi", "# xotira yetarli"],
    ["df -h /", "/dev/nvme0n1p4  137G  53G  77G  41%  /", "# diskda joy ko'p"],
    ["sensors | grep Tctl", "Tctl:  +40.9°C", "# salqin 🧊"],
    ["ping -c 1 google.com", "1 packets transmitted, 1 received, 0% packet loss", "# internet bor 🌐"],
  ];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const run = async () => {
    for (;;) {
      demo.innerHTML = "";
      for (const [cmd, out, note] of script) {
        const line = document.createElement("div");
        line.innerHTML = `<span class="p">ali@linux:~$</span> <span class="t"></span><span class="cursor"></span>`;
        demo.appendChild(line);
        const t = line.querySelector(".t");
        for (const ch of cmd) { t.textContent += ch; await sleep(reduced ? 0 : 55 + Math.random() * 50); }
        await sleep(350);
        line.querySelector(".cursor").remove();
        const o = document.createElement("div"); o.textContent = out; demo.appendChild(o);
        const n = document.createElement("div"); n.className = "c"; n.textContent = note; demo.appendChild(n);
        while (demo.children.length > 15) demo.firstChild.remove();
        await sleep(900);
      }
      await sleep(2500);
    }
  };
  run();

  // ---------- Viktorina ----------
  const pool = all;
  let score = 0, total = 0, current = null;
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const nextQ = () => {
    current = pool[Math.floor(Math.random() * pool.length)];
    const others = shuffle(pool.filter((x) => x !== current && x.c.split(" ")[0] !== current.c.split(" ")[0])).slice(0, 3);
    const opts = shuffle([current, ...others]);
    $("#quiz-q").innerHTML = "«" + plain(current.d) + "»";
    $("#quiz-res").textContent = "";
    $("#quiz-opts").innerHTML = opts.map((o) => `<button class="opt" data-ok="${o === current}">${esc(o.c)}</button>`).join("");
  };
  $("#quiz-opts").addEventListener("click", (e) => {
    const b = e.target.closest(".opt");
    if (!b || b.disabled) return;
    total++;
    const ok = b.dataset.ok === "true";
    if (ok) score++;
    $("#quiz-opts").querySelectorAll(".opt").forEach((o) => {
      o.disabled = true;
      if (o.dataset.ok === "true") o.classList.add("right");
    });
    if (!ok) b.classList.add("wrong");
    const praise = ["Zo'r! 🎉", "Barakalla! 💪", "To'g'ri! 🔥", "Ofarin! ⭐"];
    $("#quiz-res").innerHTML = ok
      ? praise[Math.floor(Math.random() * praise.length)]
      : `Afsus 😅 To'g'ri javob: <code>${esc(current.c)}</code>`;
    $("#score").textContent = score; $("#total").textContent = total;
  });
  $("#quiz-next").onclick = nextQ;

  render();
  nextQ();
})();
