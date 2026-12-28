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
    <article class="card reveal ${it.l}">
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
        <div class="cat-head"><h2><span class="cat-icon">${cat.icon}</span> ${cat.name}</h2><span class="n">${items.length} ta</span></div>
        <p class="cat-intro">${cat.intro}</p>
        <div class="grid">${items.map((it) => card(it, q)).join("")}</div>
      </section>`;
    }
    $("#list").innerHTML = html;
    $("#empty").hidden = shown > 0;
    afterRender();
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
    rippleAt(b, e);
    await copyText(b.dataset.cmd);
    b.classList.add("done"); b.textContent = "✓ nusxalandi";
    setTimeout(() => { b.classList.remove("done"); b.textContent = "📋 nusxa"; }, 1500);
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
    if (ok) confetti(b);
    $("#quiz-res").classList.remove("show"); void $("#quiz-res").offsetWidth; $("#quiz-res").classList.add("show");
    $("#score").classList.remove("score-bump"); void $("#score").offsetWidth; $("#score").classList.add("score-bump");
    $("#quiz-res").innerHTML = ok
      ? praise[Math.floor(Math.random() * praise.length)]
      : `Afsus 😅 To'g'ri javob: <code>${esc(current.c)}</code>`;
    $("#score").textContent = score; $("#total").textContent = total;
  });
  $("#quiz-next").onclick = nextQ;

  // =========================================================
  //  EFFEKTLAR
  // =========================================================
  const reduced2 = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Paydo bo'lish (scroll reveal) ----------
  const io = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }) : null;

  function afterRender() {
    const list = $("#list");
    list.classList.remove("swap"); void list.offsetWidth; list.classList.add("swap");
    list.querySelectorAll(".grid").forEach((g) => {
      g.querySelectorAll(".reveal").forEach((el, i) => el.style.setProperty("--d", (i % 6) * 0.06 + "s"));
    });
    list.querySelectorAll(".reveal, .cat").forEach((el) => {
      if (!io || reduced2) el.classList.add("in"); else io.observe(el);
    });
  }
  document.querySelectorAll(".quiz, .tips").forEach((el) => { el.classList.add("reveal"); io && !reduced2 ? io.observe(el) : el.classList.add("in"); });

  // ---------- 3D egilish va yorug'lik ----------
  if (!reduced2 && matchMedia("(hover: hover)").matches) {
    document.addEventListener("pointermove", (e) => {
      const c = e.target.closest && e.target.closest(".card");
      if (!c) return;
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--mx", x * 100 + "%");
      c.style.setProperty("--my", y * 100 + "%");
      c.style.transform = `perspective(800px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 8}deg) translateY(-3px)`;
    });
    document.addEventListener("pointerout", (e) => {
      const c = e.target.closest && e.target.closest(".card");
      if (c && !c.contains(e.relatedTarget)) c.style.transform = "";
    });
  }

  // ---------- To'lqin (ripple) ----------
  function rippleAt(el, e) {
    const r = el.getBoundingClientRect(), s = Math.max(r.width, r.height);
    const sp = document.createElement("span");
    sp.className = "ripple";
    sp.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
    el.appendChild(sp); setTimeout(() => sp.remove(), 650);
  }

  // ---------- Konfetti ----------
  function confetti(el) {
    if (reduced2) return;
    const r = el.getBoundingClientRect();
    const colors = ["#3fdc8a", "#6cb6ff", "#f5b942", "#c792ea", "#ff6b6b"];
    for (let i = 0; i < 36; i++) {
      const p = document.createElement("i");
      p.className = "confetti";
      const ang = Math.random() * Math.PI * 2, dist = 80 + Math.random() * 160;
      p.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;background:${colors[i % colors.length]};` +
        `--dx:${Math.cos(ang) * dist}px;--dy:${Math.sin(ang) * dist + 120}px;--rot:${Math.random() * 720 - 360}deg`;
      document.body.appendChild(p); setTimeout(() => p.remove(), 1300);
    }
  }

  // ---------- Progress chizig'i va "yuqoriga" tugmasi ----------
  const bar = $("#progress"), top = $("#toTop");
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    top.classList.toggle("show", scrollY > 700);
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  top.onclick = () => scrollTo({ top: 0, behavior: reduced2 ? "auto" : "smooth" });

  // ---------- Parallaks fon va sichqoncha nuri ----------
  const bgWrap = $("#bgWrap"), cglow = $("#cglow");
  if (!reduced2 && matchMedia("(hover: hover)").matches) {
    let raf = 0, mx = 0, my = 0;
    addEventListener("pointermove", (e) => {
      mx = e.clientX; my = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        cglow.classList.add("on");
        cglow.style.left = mx + "px"; cglow.style.top = my + "px";
        bgWrap.style.setProperty("--px", ((mx / innerWidth) - 0.5) * -30 + "px");
        bgWrap.style.setProperty("--py", ((my / innerHeight) - 0.5) * -30 + "px");
      });
    });
    document.addEventListener("pointerleave", () => cglow.classList.remove("on"));
  }

  // ---------- Buyruqlar yomg'iri (fon) ----------
  const cv = $("#rain");
  if (cv && !reduced2) {
    const ctx = cv.getContext("2d");
    const words = all.map((it) => it.c.split(" ")[0]).concat(["$", "~", "|", "&&", "sudo", "01", "10"]);
    const fs = 16, gap = fs * 2.6; let cols = [], w = 0, h = 0;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const rnd = () => words[Math.floor(Math.random() * words.length)];
    const resize = () => {
      w = innerWidth; h = innerHeight;
      cv.width = w * dpr; cv.height = h * dpr; cv.style.width = w + "px"; cv.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Array.from({ length: Math.ceil(w / gap) }, () => ({ y: Math.random() * -h, sp: 0.5 + Math.random() * 1.3, word: rnd(), hue: Math.random() < 0.15 ? "108,182,255" : "63,220,138" }));
    };
    resize(); addEventListener("resize", resize);
    let last = 0, running = true;
    document.addEventListener("visibilitychange", () => { running = !document.hidden; if (running) requestAnimationFrame(draw); });
    function draw(t) {
      if (!running) return;
      if (t - last > 40) {
        last = t;
        // Shaffof iz: eski harflar asta-sekin o'chadi, fon rasmi esa ko'rinib turadi
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = "rgba(0,0,0,0.12)";
        ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = "source-over";
        ctx.font = `bold ${fs}px ui-monospace, monospace`;
        cols.forEach((c, i) => {
          const x = i * gap + 4;
          const len = c.word.length;
          for (let k = 0; k < len; k++) {
            const head = k === len - 1;
            ctx.fillStyle = head ? "rgba(220,255,235,1)" : `rgba(${c.hue},${0.35 + 0.6 * (k / len)})`;
            ctx.shadowColor = head ? `rgba(${c.hue},1)` : "transparent";
            ctx.shadowBlur = head ? 12 : 0;
            ctx.fillText(c.word[k], x, c.y + k * fs);
          }
          c.y += c.sp * fs * 0.45;
          if (c.y > h + 60) { c.y = -Math.random() * 400; c.word = rnd(); }
        });
        ctx.shadowBlur = 0;
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  render();
  nextQ();
})();
