/* Growth Hacking Field Guide companion: diagrams (index.html) and calculators (tools.html).
   Vanilla JS, no dependencies. Every block checks that its host element exists. */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  function $(id) { return document.getElementById(id); }
  function s(tag, attrs, parent, text) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) if (attrs[k] !== undefined) n.setAttribute(k, attrs[k]);
    if (text !== undefined) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }
  function h(tag, attrs, html) {
    var n = document.createElement(tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (html !== undefined) n.innerHTML = html;
    return n;
  }
  function num(id) { var v = parseFloat($(id).value); return isFinite(v) ? v : 0; }
  function fmt(n, d) {
    if (!isFinite(n)) return "∞";
    return n.toLocaleString("en-IN", { maximumFractionDigits: d === undefined ? 0 : d, minimumFractionDigits: 0 });
  }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var NOTE = function (n) { return "../#/note/growth-hacking-" + n; };

  /* clickable diagram helper: items = [{g, render()}] */
  function makeInteractive(items, detail, startIdx) {
    function select(i) {
      items.forEach(function (it, j) {
        it.g.classList.toggle("on", i === j);
        it.g.setAttribute("aria-pressed", i === j ? "true" : "false");
      });
      detail.className = "detail " + (items[i].cls || "");
      detail.innerHTML = items[i].html;
    }
    items.forEach(function (it, i) {
      it.g.setAttribute("class", "hit");
      it.g.setAttribute("tabindex", "0");
      it.g.setAttribute("role", "button");
      it.g.addEventListener("click", function () { select(i); });
      it.g.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(i); }
      });
    });
    select(startIdx || 0);
  }

  /* ================= INDEX: AARRR funnel ================= */
  if ($("funnel")) (function () {
    var svg = $("funnel"), stages = [
      { n: "Acquisition", q: "How do people find us?", c: "c4", ch: "4-acquisition", m: ["Visitors by source", "Signups", "Cost per signup"],
        t: "Find the channels where your customers already are and test them cheaply (Bullseye). Check product-channel fit and the CPC → CVR → CPA → payback ladder." },
      { n: "Activation", q: "Do they reach first value?", c: "c5", ch: "5-activation-and-onboarding", m: ["% completing the key first action", "Time to value"],
        t: "A behaviour, not a signup. Find the aha action from retention data, prove it with an experiment, then cut every step between signup and value." },
      { n: "Retention", q: "Do they come back?", c: "c6", ch: "6-retention-and-engagement", m: ["Day-7 and Day-30 retention", "Weekly active users", "NRR / GRR"],
        t: "The foundation. If the curve doesn't flatten, every other stage is wasted. Fix this before scaling acquisition (the leaky bucket)." },
      { n: "Referral", q: "Do they bring others?", c: "c7", ch: "7-referral-and-virality", m: ["Invites per user", "K-factor", "NPS"],
        t: "Word of mouth, incentivised referral or inherent virality. K = invites × conversion; below 1 it still multiplies users by 1/(1−K)." },
      { n: "Revenue", q: "Do they pay (more)?", c: "c8", ch: "8-monetization", m: ["Conversion to paid", "ARPU", "LTV", "Quick ratio"],
        t: "Pricing multiplies everything upstream yet is the least-tested lever. Choose a value metric and judge price tests by revenue per visitor." }
    ];
    var items = [];
    stages.forEach(function (st, i) {
      var top = 20 + i * 66, w0 = 480 - i * 70, w1 = 480 - (i + 1) * 70, cx = 260;
      var g = s("g", { "aria-label": st.n + ": " + st.q }, svg);
      s("path", { "class": "shape", d: "M" + (cx - w0 / 2) + "," + top + " L" + (cx + w0 / 2) + "," + top + " L" + (cx + w1 / 2) + "," + (top + 60) + " L" + (cx - w1 / 2) + "," + (top + 60) + "Z",
        style: "fill:color-mix(in srgb,var(--" + st.c + ") 22%,var(--surface));stroke:var(--" + st.c + ")", "stroke-width": 1.5 }, g);
      s("text", { x: cx, y: top + 27, "text-anchor": "middle", "font-weight": 700, "font-size": 15, "letter-spacing": "2" }, g, st.n.toUpperCase());
      s("text", { x: cx, y: top + 46, "text-anchor": "middle", "font-size": 12, style: "fill:var(--muted)" }, g, st.q);
      items.push({ g: g, cls: st.c, html: "<div class='eyebrow'>Stage " + (i + 1) + " of 5</div><h3>" + st.n + "</h3><p><b>" + st.q + "</b> " + st.t + "</p><ul>" +
        st.m.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul><p style='margin-top:10px'><a href='" + NOTE(st.ch) + "'>Read the chapter →</a></p>" });
    });
    makeInteractive(items, $("funnel-d"), 2);
  })();

  /* ================= INDEX: experiment loop ================= */
  if ($("loopsvg")) (function () {
    var svg = $("loopsvg"), cx = 220, cy = 195, R = 140;
    var defs = s("defs", {}, svg), mk = s("marker", { id: "ah", viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse" }, defs);
    s("path", { d: "M0,0 L10,5 L0,10z", style: "fill:var(--muted)" }, mk);
    var steps = [
      ["Ideate", "backlog", "Ideas come from evidence: funnel drop-offs, interviews and recordings, competitor teardowns, behavioural psychology and customer language. Keep one shared backlog."],
      ["Prioritise", "ICE / RICE", "ICE averages Impact, Confidence and Ease (1–10). RICE = Reach × Impact × Confidence ÷ Effort. Score as a group, and re-rank after every result."],
      ["Test", "A/B, fake door", "Write the hypothesis first: evidence, change, metric, threshold, guardrail. Randomise by user, size the test (≈16·p(1−p)/δ²), run whole weeks, check for SRM."],
      ["Analyse", "stats, segments", "Use confidence intervals, not just p-values. Avoid peeking, many metrics, novelty effects, segment fishing, seasonality and Simpson's paradox."],
      ["Learn", "log + decide", "Log every test with a decision (ship / iterate / kill) and a one-line learning. A flat result is information; an unlogged test is the only real failure."]
    ];
    var pts = steps.map(function (_, i) { var a = -Math.PI / 2 + i * 2 * Math.PI / 5; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
    pts.forEach(function (p, i) {
      var q = pts[(i + 1) % 5], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
      var mx = (p[0] + q[0]) / 2 + (-uy) * -22, my = (p[1] + q[1]) / 2 + ux * -22;
      s("path", { d: "M" + (p[0] + ux * 52) + "," + (p[1] + uy * 52) + " Q" + mx + "," + my + " " + (q[0] - ux * 54) + "," + (q[1] - uy * 54), fill: "none", style: "stroke:var(--muted)", "stroke-width": 1.6, "marker-end": "url(#ah)" }, svg);
    });
    s("text", { x: cx, y: cy - 4, "text-anchor": "middle", "font-size": 13, style: "fill:var(--muted)" }, svg, "repeat");
    s("text", { x: cx, y: cy + 14, "text-anchor": "middle", "font-size": 13, style: "fill:var(--muted)" }, svg, "weekly");
    var items = steps.map(function (st, i) {
      var g = s("g", { "aria-label": "Step " + (i + 1) + ": " + st[0] }, svg);
      s("circle", { "class": "shape", cx: pts[i][0], cy: pts[i][1], r: 48, style: "fill:color-mix(in srgb,var(--c3) 16%,var(--surface));stroke:var(--c3)", "stroke-width": 1.5 }, g);
      s("text", { x: pts[i][0], y: pts[i][1] - 2, "text-anchor": "middle", "font-weight": 700, "font-size": 14 }, g, st[0]);
      s("text", { x: pts[i][0], y: pts[i][1] + 16, "text-anchor": "middle", "font-size": 10.5, style: "fill:var(--muted)" }, g, st[1]);
      return { g: g, cls: "c3", html: "<div class='eyebrow'>Step " + (i + 1) + " of 5</div><h3>" + st[0] + "</h3><p>" + st[2] + "</p><p><a href='tools.html#" + (i === 1 ? "ice" : "sample") + "'>" + (i === 1 ? "Open the backlog scorer →" : "Open the sample-size calculator →") + "</a> · <a href='" + NOTE("3-experimentation") + "'>Chapter 3 →</a></p>" };
    });
    makeInteractive(items, $("loop-d"), 0);
  })();

  /* ================= INDEX: North Star tree ================= */
  if ($("nssvg")) (function () {
    var svg = $("nssvg");
    var root = s("g", { "aria-label": "North Star: nights booked" }, svg);
    s("rect", { "class": "shape", x: 160, y: 14, width: 200, height: 62, rx: 12, style: "fill:color-mix(in srgb,var(--c2) 22%,var(--surface));stroke:var(--c2)", "stroke-width": 1.5 }, root);
    s("text", { x: 260, y: 38, "text-anchor": "middle", "font-size": 11, "letter-spacing": "2", style: "fill:var(--muted)" }, root, "NORTH STAR METRIC");
    s("text", { x: 260, y: 62, "text-anchor": "middle", "font-weight": 700, "font-size": 18 }, root, "Nights booked");
    var kids = [
      ["BREADTH", "Searchers", "SEO, paid, brand, referrals", "How many people come looking. Owned by the acquisition team."],
      ["EFFICIENCY", "Search → booking rate", "ranking, price, trust, UX", "How well searchers convert. Owned by the search and trust teams."],
      ["DEPTH", "Nights per booking", "min-stay rules, trip planning", "How much value each booking carries. Owned by the trip-planning team."]
    ];
    var items = [{ g: root, cls: "c2", html: "<h3>Why a North Star?</h3><p>The single number that best captures value delivered to customers and predicts long-term revenue. It keeps a local win in one funnel step from quietly harming the whole.</p><ul><li>Reflects value delivered, not just captured</li><li>Leads revenue, with a lag</li><li>Movable by its owners within weeks</li></ul><p style='margin-top:8px'><b>Common mistake:</b> using revenue as the North Star. It lags behaviour and invites short-term squeezes.</p><p><a href='" + NOTE("2-analytics-and-metrics") + "'>Chapter 2 →</a></p>" }];
    kids.forEach(function (k, i) {
      var x = 15 + i * 170;
      s("path", { d: "M260,76 C260,110 " + (x + 80) + ",110 " + (x + 80) + ",150", fill: "none", style: "stroke:var(--line)", "stroke-width": 2 }, svg);
      if (i < 2) s("text", { x: x + 165, y: 205, "text-anchor": "middle", "font-size": 20, style: "fill:var(--muted)" }, svg, "×");
      var g = s("g", { "aria-label": k[0] + ": " + k[1] }, svg);
      s("rect", { "class": "shape", x: x, y: 150, width: 160, height: 110, rx: 10, style: "fill:var(--surface);stroke:var(--c2)", "stroke-width": 1.2 }, g);
      s("text", { x: x + 80, y: 174, "text-anchor": "middle", "font-size": 11, "letter-spacing": "2", style: "fill:var(--c2)", "font-weight": 700 }, g, k[0]);
      s("text", { x: x + 80, y: 198, "text-anchor": "middle", "font-weight": 700, "font-size": 13.5 }, g, k[1]);
      s("text", { x: x + 80, y: 226, "text-anchor": "middle", "font-size": 11, style: "fill:var(--muted)" }, g, "levers:");
      s("text", { x: x + 80, y: 242, "text-anchor": "middle", "font-size": 11, style: "fill:var(--muted)" }, g, k[2]);
      items.push({ g: g, cls: "c2", html: "<div class='eyebrow'>Input metric · " + k[0].toLowerCase() + "</div><h3>" + k[1] + "</h3><p>" + k[3] + "</p><p>Levers: " + k[2] + ".</p><p>Amplitude's North Star Playbook splits inputs into breadth, depth, frequency and efficiency. The North Star is roughly their product, so each team moves one factor.</p>" });
    });
    makeInteractive(items, $("ns-d"), 0);
  })();

  /* ================= INDEX: Bullseye ================= */
  if ($("bull")) (function () {
    var svg = $("bull"), rings = [
      [180, "WHAT'S POSSIBLE", "19 channels", "Outer ring · What's possible", "Write one concrete idea for every one of the 19 traction channels, however unlikely: viral, PR, unconventional PR, SEM, social and display ads, offline ads, SEO, content, email, engineering as marketing, targeting blogs, business development, sales, affiliates, existing platforms, trade shows, offline events, speaking, community building.", 14],
      [118, "WHAT'S PROBABLE", "~3 channels", "Middle ring · What's probable", "Pick the three or so most promising and run cheap tests (a small ad budget, 30 outreach messages, one community post, one SEO page) to get real numbers. You're after signal, not scale.", 26],
      [56, "WHAT'S WORKING", "1 channel", "Bullseye · What's working", "Commit your effort to the single channel that clearly moves the needle. Revisit the outer rings when it saturates. Common mistake: spreading effort evenly across ten channels.", 42]
    ];
    var items = rings.map(function (r) {
      var g = s("g", { "aria-label": r[3] }, svg);
      s("circle", { "class": "shape", cx: 200, cy: 200, r: r[0], style: "fill:color-mix(in srgb,var(--c4) " + r[5] + "%,var(--surface));stroke:var(--c4)", "stroke-width": 1.5 }, g);
      var y = r[0] === 56 ? 196 : 200 - r[0] + 24;
      s("text", { x: 200, y: y, "text-anchor": "middle", "font-size": 11, "letter-spacing": "1.5", "font-weight": 700 }, g, r[1]);
      s("text", { x: 200, y: y + 17, "text-anchor": "middle", "font-size": 12, style: "fill:var(--muted)" }, g, r[2]);
      return { g: g, cls: "c4", html: "<h3>" + r[3] + "</h3><p>" + r[4] + "</p><p><a href='" + NOTE("4-acquisition") + "'>Chapter 4 →</a> · <a href='tools.html#paid'>Paid ladder calculator →</a></p>" };
    });
    makeInteractive(items, $("bull-d"), 0);
  })();

  /* ================= INDEX: retention curves ================= */
  if ($("ret")) (function () {
    var svg = $("ret"), X0 = 50, X1 = 500, Y0 = 270, Y1 = 20, T = 12;
    function px(t) { return X0 + (X1 - X0) * t / T; }
    function py(v) { return Y0 - (Y0 - Y1) * v / 100; }
    [0, 25, 50, 75, 100].forEach(function (v) {
      s("line", { x1: X0, x2: X1, y1: py(v), y2: py(v), style: "stroke:var(--line)" }, svg);
      s("text", { x: X0 - 8, y: py(v) + 4, "text-anchor": "end", "font-size": 11, style: "fill:var(--muted)" }, svg, v + "%");
    });
    s("text", { x: (X0 + X1) / 2, y: 305, "text-anchor": "middle", "font-size": 12, style: "fill:var(--muted)" }, svg, "time since signup (weeks / months)");
    var curves = [
      ["Decays to zero", "c9", function (t) { return 100 * Math.exp(-0.42 * t); }],
      ["Flattens: product-market fit", "c2", function (t) { return 28 + 72 * Math.exp(-0.65 * t); }],
      ["Smile: users return", "c8", function (t) { return 14 + 86 * Math.exp(-0.7 * t) + 2.6 * Math.max(0, t - 5); }]
    ];
    var chips = $("ret-chips");
    curves.forEach(function (c) {
      var d = "";
      for (var t = 0; t <= T + 0.001; t += 0.25) d += (d ? " L" : "M") + px(t).toFixed(1) + "," + py(c[2](t)).toFixed(1);
      var p = s("path", { d: d, fill: "none", style: "stroke:var(--" + c[1] + ")", "stroke-width": 3, "stroke-linecap": "round" }, svg);
      var b = h("button", { type: "button", "aria-pressed": "true", "class": c[1] }, "<span class='dot'></span>" + c[0]);
      b.addEventListener("click", function () {
        var on = b.getAttribute("aria-pressed") !== "true";
        b.setAttribute("aria-pressed", on ? "true" : "false");
        p.style.opacity = on ? 1 : 0.08;
      });
      chips.appendChild(b);
    });
  })();

  /* ================= INDEX: funnel vs loop ================= */
  if ($("fvl")) (function () {
    var svg = $("fvl"), X0 = 50, X1 = 500, Y0 = 250, Y1 = 30, turns = 6;
    var funnel = [], loop = [], cf = 0, cl = 0, visitors = 1000, conv = 0.05, perActive = 25;
    for (var i = 0; i < turns; i++) {
      cf += 1000 * conv; funnel.push(cf);
      var na = visitors * conv; cl += na; loop.push(cl); visitors = na * perActive;
    }
    var maxV = Math.ceil(Math.max(cl, cf) / 100) * 100;
    function py(v) { return Y0 - (Y0 - Y1) * v / maxV; }
    for (var g = 0; g <= 4; g++) {
      var v = maxV * g / 4;
      s("line", { x1: X0, x2: X1, y1: py(v), y2: py(v), style: "stroke:var(--line)" }, svg);
      s("text", { x: X0 - 8, y: py(v) + 4, "text-anchor": "end", "font-size": 11, style: "fill:var(--muted)" }, svg, fmt(v));
    }
    var bw = (X1 - X0) / turns, bars = [];
    for (i = 0; i < turns; i++) {
      var x = X0 + i * bw;
      s("text", { x: x + bw / 2, y: Y0 + 18, "text-anchor": "middle", "font-size": 11, style: "fill:var(--muted)" }, svg, "turn " + (i + 1));
      var a = s("rect", { x: x + bw * 0.14, y: Y0, width: bw * 0.33, height: 0, rx: 3, style: "fill:var(--c4)" }, svg);
      var b = s("rect", { x: x + bw * 0.53, y: Y0, width: bw * 0.33, height: 0, rx: 3, style: "fill:var(--c7)" }, svg);
      bars.push([a, b]);
    }
    s("rect", { x: X0, y: 6, width: 10, height: 10, style: "fill:var(--c4)" }, svg); s("text", { x: X0 + 16, y: 15, "font-size": 12 }, svg, "Funnel: cumulative active users");
    s("rect", { x: X0 + 230, y: 6, width: 10, height: 10, style: "fill:var(--c7)" }, svg); s("text", { x: X0 + 246, y: 15, "font-size": 12 }, svg, "Loop: cumulative active users");
    var out = $("fvl-out");
    function draw(k) {
      bars.forEach(function (pair, j) {
        var f = j < k ? funnel[j] : 0, l = j < k ? loop[j] : 0;
        pair[0].setAttribute("y", py(f)); pair[0].setAttribute("height", Y0 - py(f));
        pair[1].setAttribute("y", py(l)); pair[1].setAttribute("height", Y0 - py(l));
      });
      out.textContent = k ? "After turn " + k + ": funnel " + fmt(funnel[k - 1]) + " · loop " + fmt(loop[k - 1]) + " active users" : "";
    }
    var timer = null;
    $("fvl-play").addEventListener("click", function () {
      clearInterval(timer); var k = 0; draw(0);
      timer = setInterval(function () { k++; draw(k); if (k >= turns) clearInterval(timer); }, 550);
    });
    draw(turns);
  })();

  /* ================= INDEX: chapter cards ================= */
  if ($("chapter-grid")) (function () {
    var ch = [
      ["1", "foundations", "Week 1", "Foundations", "Growth vs marketing, product-market fit first, the Sean Ellis test, AARRR, the growth team.", 14],
      ["2", "analytics-and-metrics", "Week 2", "Analytics & Metrics", "Vanity vs actionable metrics, North Star, tracking plans, cohorts, unit economics, SQL.", 9],
      ["3", "experimentation", "Week 3", "Experimentation", "Hypotheses, ICE/PIE/RICE, A/B test design, sample size, reading results honestly.", 9],
      ["4", "acquisition", "Week 4", "Acquisition", "Product-channel fit, 19 channels and Bullseye, SEO, content, paid ladder, outbound.", 9],
      ["5", "activation-and-onboarding", "Week 5", "Activation & Onboarding", "Aha moments, time-to-value, landing pages, Fogg's model, dark patterns.", 8],
      ["6", "retention-and-engagement", "Week 6", "Retention & Engagement", "Retention curves, churn maths, NRR/GRR, Hook model, lifecycle messaging, win-back.", 8],
      ["7", "referral-and-virality", "Week 7", "Referral & Virality", "K-factor, referral design, Dropbox/PayPal/Airbnb, loops, atomic networks.", 9],
      ["8", "monetization", "Week 8 · part 1", "Monetization", "Value metric, pricing, paywalls and trials, UPI, quick ratio, growth model.", 8],
      ["9", "capstone-playbook", "Week 8 · part 2", "Capstone Playbook", "Five live experiments, experiment cards, the final report, self-assessment rubric.", 7]
    ];
    var grid = $("chapter-grid");
    ch.forEach(function (c) {
      var a = h("article", { "class": "card course-card c" + c[0] },
        "<div class='num'>CHAPTER " + c[0] + " · " + c[2].toUpperCase() + "</div><h3>" + c[3] + "</h3><p>" + c[4] + "</p>" +
        "<div class='links'><a href='" + NOTE(c[0] + "-" + c[1]) + "'>Notes →</a><a href='../pdfs/growth-hacking-" + c[0] + "-of-10-" + c[1] + ".pdf'>PDF · " + c[5] + " pp</a></div>");
      grid.appendChild(a);
    });
  })();

  /* ================= TOOLS: chart helper ================= */
  function lineChart(host, series, opts) {
    host.innerHTML = "";
    var W = 900, H = 300, X0 = 70, X1 = W - 16, Y0 = H - 34, Y1 = 26;
    var svg = s("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": opts.label }, host);
    var n = series[0].values.length, maxV = 0;
    series.forEach(function (se) { se.values.forEach(function (v) { if (v > maxV) maxV = v; }); });
    maxV = maxV || 1;
    var mag = Math.pow(10, Math.floor(Math.log10(maxV))), step = [1, 2, 2.5, 5, 10].map(function (m) { return m * mag; }).filter(function (st) { return maxV / st <= 5; })[0] || mag * 10;
    var top = Math.ceil(maxV / step) * step;
    function px(i) { return X0 + (X1 - X0) * (n === 1 ? 0 : i / (n - 1)); }
    function py(v) { return Y0 - (Y0 - Y1) * v / top; }
    for (var v = 0; v <= top + 1e-9; v += step) {
      s("line", { x1: X0, x2: X1, y1: py(v), y2: py(v), style: "stroke:var(--line)" }, svg);
      s("text", { x: X0 - 8, y: py(v) + 4, "text-anchor": "end" }, svg, fmt(v));
    }
    var tstep = Math.max(1, Math.ceil((n - 1) / 6));
    for (var i = 0; i < n; i += tstep) s("text", { x: px(i), y: Y0 + 18, "text-anchor": "middle" }, svg, opts.x(i));
    var lx = X0;
    series.forEach(function (se) {
      var d = se.values.map(function (v, i) { return (i ? "L" : "M") + px(i).toFixed(1) + "," + py(v).toFixed(1); }).join(" ");
      s("path", { d: d, fill: "none", style: "stroke:var(--" + se.c + ")", "stroke-width": 2.5, "stroke-linejoin": "round" }, svg);
      s("rect", { x: lx, y: 6, width: 10, height: 10, rx: 2, style: "fill:var(--" + se.c + ")" }, svg);
      s("text", { x: lx + 15, y: 15, style: "fill:var(--ink)" }, svg, se.name);
      lx += 22 + se.name.length * 6.6;
    });
  }
  function outs(id, pairs) {
    $(id).innerHTML = pairs.map(function (p) { return "<div><small>" + p[0] + "</small><b>" + p[1] + "</b></div>"; }).join("");
  }
  function bind(ids, fn) { ids.forEach(function (id) { $(id).addEventListener("input", fn); }); fn(); }

  /* ================= TOOLS: ICE / RICE ================= */
  if ($("ice-body")) (function () {
    var rows = [
      ["Cut signup form from 6 fields to 3", 8, 7, 9, 4000, 1],
      ["Add onboarding checklist", 7, 6, 6, 3000, 2],
      ["Launch referral rewards", 9, 5, 4, 2500, 4],
      ["Exit-intent discount pop-up", 4, 5, 8, 6000, 1]
    ];
    var body = $("ice-body");
    function score(r) { return { ice: (r[1] + r[2] + r[3]) / 3, rice: r[5] > 0 ? r[4] * r[1] * (r[2] / 10) / r[5] : 0 }; }
    function render() {
      body.innerHTML = "";
      rows.forEach(function (r, i) {
        var sc = score(r), tr = document.createElement("tr");
        tr.innerHTML = "<td>" + (i + 1) + "</td><td class='idea'><input aria-label='Idea' value=\"" + esc(r[0]) + "\"></td>" +
          [1, 2, 3, 4, 5].map(function (k) { return "<td><input aria-label='" + ["", "Impact", "Confidence", "Ease", "Reach", "Effort"][k] + "' type='number' step='" + (k >= 4 ? "any" : "1") + "' min='0' value='" + r[k] + "'></td>"; }).join("") +
          "<td class='num'>" + sc.ice.toFixed(1) + "</td><td class='num'>" + fmt(sc.rice, 0) + "</td><td><button class='x' type='button' aria-label='Remove idea'>×</button></td>";
        var inputs = tr.querySelectorAll("input");
        inputs.forEach(function (inp, k) {
          inp.addEventListener("input", function () {
            r[k] = k === 0 ? inp.value : (parseFloat(inp.value) || 0);
            var sc2 = score(r), cells = tr.querySelectorAll("td.num");
            cells[0].textContent = sc2.ice.toFixed(1); cells[1].textContent = fmt(sc2.rice, 0);
          });
        });
        tr.querySelector(".x").addEventListener("click", function () { rows.splice(i, 1); render(); });
        body.appendChild(tr);
      });
    }
    $("ice-add").addEventListener("click", function () { rows.push(["New idea", 5, 5, 5, 1000, 1]); render(); });
    $("ice-sort").addEventListener("click", function () { rows.sort(function (a, b) { return score(b).ice - score(a).ice; }); render(); });
    $("ice-sort-r").addEventListener("click", function () { rows.sort(function (a, b) { return score(b).rice - score(a).rice; }); render(); });
    render();
  })();

  /* ================= TOOLS: sample size ================= */
  if ($("ss-out")) bind(["ss-p", "ss-d", "ss-v", "ss-k"], function () {
    var p = num("ss-p") / 100, d = num("ss-d") / 100, v = num("ss-v"), k = Math.max(2, Math.round(num("ss-k")));
    var n = d > 0 && p > 0 && p < 1 ? Math.ceil(16 * p * (1 - p) / (d * d) - 1e-9) : NaN, total = n * k, days = v > 0 ? total / v : NaN;
    var weeks = Math.max(1, Math.ceil(days / 7));
    outs("ss-out", [["Users per variant", fmt(n)], ["Total users", fmt(total)], ["Days at this traffic", fmt(days, 1)], ["Run for (whole weeks)", isFinite(days) ? weeks + " wk" : "—"], ["Relative lift", fmt(d / p * 100, 1) + "%"]]);
    var msg = !isFinite(n) ? "Enter a baseline between 0 and 100% and a lift above 0." :
      days <= 28 ? "Feasible. Run " + weeks + " full week" + (weeks > 1 ? "s" : "") + " so weekday and weekend behaviour are both captured, and don't stop early." :
      days <= 56 ? "Possible but slow (" + weeks + " weeks). Consider a bolder change, which means a bigger δ, or a metric higher in the funnel." :
      "Not realistic at this traffic (" + fmt(days) + " days). Test a bigger swing, measure clicks instead of purchases, or use qualitative research.";
    $("ss-v-out").textContent = msg;
  });

  /* ================= TOOLS: unit economics ================= */
  if ($("u-out")) bind(["u-arpa", "u-gm", "u-ch", "u-cac"], function () {
    var arpa = num("u-arpa"), gm = num("u-gm") / 100, ch = num("u-ch") / 100, cac = num("u-cac");
    var gp = arpa * gm, ltv = ch > 0 ? gp / ch : Infinity, ratio = cac > 0 ? ltv / cac : Infinity, pay = gp > 0 ? cac / gp : Infinity, life = ch > 0 ? 1 / ch : Infinity;
    outs("u-out", [["Monthly gross profit / account", fmt(gp, 2)], ["Average lifetime (months)", fmt(life, 1)], ["LTV", fmt(ltv)], ["LTV : CAC", fmt(ratio, 2)], ["CAC payback (months)", fmt(pay, 2)]]);
    var v = [];
    v.push(ratio >= 3 ? "LTV:CAC of " + fmt(ratio, 1) + " clears Skok's 3× guideline." : "LTV:CAC of " + fmt(ratio, 1) + " is below 3×. Each customer barely pays for their acquisition plus overheads.");
    if (gm < 0.8) v.push("Margin is under 80%, so treat the 3× benchmark as a floor, not a target.");
    v.push(pay <= 12 ? "Payback of " + fmt(pay, 1) + " months is comfortable for most stages." : pay <= 20 ? "Payback of " + fmt(pay, 1) + " months can work for enterprise land-and-expand, if you have the capital." : "Payback of " + fmt(pay, 1) + " months ties up a lot of cash. Check churn and CAC first.");
    v.push("Cutting churn by 2 points would make LTV " + fmt(ch > 0.02 ? gp / (ch - 0.02) : Infinity) + ".");
    $("u-v").textContent = v.join(" ");
  });

  /* ================= TOOLS: paid ladder ================= */
  if ($("p-out")) bind(["p-spend", "p-imp", "p-clk", "p-cv", "p-ltv", "p-rev"], function () {
    var sp = num("p-spend"), im = num("p-imp"), cl = num("p-clk"), cv = num("p-cv"), lt = num("p-ltv"), rv = num("p-rev");
    var cpm = im ? sp / im * 1000 : NaN, ctr = im ? cl / im : NaN, cpc = cl ? sp / cl : NaN, cvr = cl ? cv / cl : NaN, cpa = cvr ? cpc / cvr : NaN, roas = sp ? rv / sp : NaN;
    outs("p-out", [["CPM", fmt(cpm, 2)], ["CTR", fmt(ctr * 100, 2) + "%"], ["CPC", fmt(cpc, 2)], ["CVR", fmt(cvr * 100, 2) + "%"], ["CPA", fmt(cpa, 2)], ["ROAS", fmt(roas, 2) + "×"]]);
    $("p-v").textContent = !isFinite(cpa) ? "Enter clicks and conversions to compute CPA." :
      cpa < lt ? "Pays back: CPA " + fmt(cpa, 2) + " vs " + fmt(lt) + " lifetime gross profit (" + fmt(lt / cpa, 1) + "× cover). Climb the budget only while CPA holds." :
      "Loses money on every signup: CPA " + fmt(cpa, 2) + " vs " + fmt(lt) + " lifetime gross profit. Fix the creative or the conversion rate, or drop the channel.";
  });

  /* ================= TOOLS: virality ================= */
  if ($("v-out")) bind(["v-i", "v-c", "v-n", "v-t", "v-h"], function () {
    var i = num("v-i"), c = num("v-c") / 100, N = num("v-n"), T = Math.max(1, Math.round(num("v-t"))), H = Math.min(730, Math.max(T, Math.round(num("v-h"))));
    var K = i * c, mult = K < 1 ? 1 / (1 - K) : Infinity;
    var vals = [], noRef = [], total = N, fresh = N;
    for (var d = 0; d <= H; d++) {
      if (d > 0 && d % T === 0) { fresh = fresh * K; total += fresh; }
      vals.push(total); noRef.push(N);
    }
    outs("v-out", [["K-factor", fmt(K, 2)], ["Multiplier 1/(1−K)", K < 1 ? fmt(mult, 2) + "×" : "self-sustaining"], ["Users after " + H + " days", fmt(total)], ["Viral cycles run", fmt(Math.floor(H / T))]]);
    lineChart($("v-chart"), [{ name: "With referrals", c: "c7", values: vals }, { name: "Seed only", c: "c4", values: noRef }], { label: "Cumulative users over time", x: function (k) { return "d" + k; } });
    $("v-v").textContent = K >= 1 ? "K ≥ 1: each cohort replaces itself or more, so growth is exponential. That is rare and usually temporary at scale. Check for fraud and spammy invites." :
      "K = " + fmt(K, 2) + ": referrals amplify rather than sustain. Every user you buy or earn behaves like " + fmt(mult, 2) + " users. Halving the cycle time gets you there faster without changing K.";
  });

  /* ================= TOOLS: quick ratio ================= */
  if ($("q-out")) bind(["q-start", "q-new", "q-exp", "q-res", "q-ch", "q-con"], function () {
    var st = num("q-start"), nw = num("q-new"), ex = num("q-exp"), rs = num("q-res"), ch = num("q-ch"), co = num("q-con");
    var qr = (ch + co) ? (nw + ex + rs) / (ch + co) : Infinity, grr = st ? (st - ch - co) / st : NaN, nrr = st ? (st - ch - co + ex) / st : NaN, end = st + nw + ex + rs - ch - co;
    outs("q-out", [["Quick ratio", fmt(qr, 2)], ["Net new MRR", fmt(nw + ex + rs - ch - co)], ["Ending MRR", fmt(end)], ["GRR (month)", fmt(grr * 100, 1) + "%"], ["NRR (month)", fmt(nrr * 100, 1) + "%"]]);
    $("q-v").textContent = (qr >= 4 ? "Strong growth quality (≈4 or above)." : qr >= 1 ? "Growing, but leaky: you lose $1 for every $" + fmt(qr, 1) + " you add. Look at churn and contraction." : "Shrinking: losses outpace gains.") +
      (nrr > 1 ? " NRR above 100% means you'd grow with zero new customers." : "") + " Use this as a health check, not a target to game.";
  });

  /* ================= TOOLS: growth model ================= */
  if ($("m-out")) (function () {
    var ids = ["m-traffic", "m-sign", "m-act", "m-ret", "m-arpu", "m-mo"];
    function run(inp) {
      var a = 0, act = [], rev = [], newU = inp.traffic * inp.sign * inp.act;
      for (var t = 0; t < inp.mo; t++) { a = a * inp.ret + newU; act.push(a); rev.push(a * inp.arpu); }
      return { act: act, rev: rev, newU: newU };
    }
    function read() { return { traffic: num("m-traffic"), sign: num("m-sign") / 100, act: num("m-act") / 100, ret: Math.min(num("m-ret") / 100, 0.999), arpu: num("m-arpu"), mo: Math.min(60, Math.max(3, Math.round(num("m-mo")))) }; }
    bind(ids, function () {
      var inp = read(), r = run(inp), last = r.rev[r.rev.length - 1];
      var cum = r.rev.reduce(function (x, y) { return x + y; }, 0), ss = inp.ret < 1 ? r.newU / (1 - inp.ret) : Infinity;
      outs("m-out", [["New actives / month", fmt(r.newU)], ["Actives in month " + inp.mo, fmt(r.act[r.act.length - 1])], ["Revenue in month " + inp.mo, fmt(last)], ["Cumulative revenue", fmt(cum)], ["Steady-state actives", fmt(ss)]]);
      lineChart($("m-chart"), [{ name: "Revenue / month", c: "c8", values: r.rev }], { label: "Monthly revenue", x: function (k) { return "M" + (k + 1); } });
      var labels = { traffic: "Traffic", sign: "Visit → signup", act: "Signup → active", ret: "Retention", arpu: "ARPU" };
      var res = Object.keys(labels).map(function (k) {
        var x = {}; for (var q in inp) x[q] = inp[q];
        x[k] = k === "ret" ? Math.min(inp.ret * 1.1, 0.999) : inp[k] * 1.1;
        var r2 = run(x); return [labels[k], last ? (r2.rev[r2.rev.length - 1] / last - 1) * 100 : 0];
      }).sort(function (a, b) { return b[1] - a[1]; });
      var mx = Math.max.apply(null, res.map(function (x) { return Math.abs(x[1]); })) || 1;
      $("m-bars").innerHTML = res.map(function (x, i) {
        return "<div class='row'><span>" + x[0] + (i === 0 ? " <b>← test this</b>" : "") + "</span><div class='bar' style='width:" + Math.max(2, Math.abs(x[1]) / mx * 100) + "%'></div><span class='val'>+" + fmt(x[1], 1) + "%</span></div>";
      }).join("");
    });
  })();
})();
