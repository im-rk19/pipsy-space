(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var inr = function (n) { return "₹" + Math.round(n).toLocaleString("en-IN"); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------- Phone data: December 2026 snapshot (Part 10). sec = years of security updates (null = not stated). ---------- */
  var PHONES = [
    { n: "Lava Virat V1 Pro", p: 14999, v: "6 GB + 128 GB", os: "android", b: 1, sec: 2, t: ["value"], why: "91mobiles' best overall under ₹20,000; Indian brand", ram: 6 },
    { n: "Moto G37 Power", p: 14999, v: "4 GB + 64 GB (8 GB + 128 GB is ₹22,999)", os: "android", b: 1, sec: 3, t: ["camera"], why: "91mobiles' best cameras under ₹20,000", ram: 4 },
    { n: "Vivo T5 Lite", p: 17999, v: "4 GB + 64 GB (6 GB + 128 GB is ₹22,999)", os: "android", b: 1, sec: 4, t: ["battery"], why: "91mobiles' best battery under ₹20,000", ram: 4 },
    { n: "Ai+ Nova 2 Power", p: 17999, v: "6 GB + 128 GB (8 GB is ₹19,999)", os: "android", b: 1, sec: null, t: ["gaming", "value"], why: "Best performance under ₹20,000 (Dimensity 7100); Indian brand", ram: 6 },
    { n: "Samsung Galaxy F70e", p: 17999, v: "4 GB + 128 GB (6 GB is ₹20,999)", os: "android", b: 1, sec: 6, t: ["updates", "simple"], why: "6 OS upgrades + 6 years of security updates: the longest support in this band", ram: 4 },
    { n: "Realme P4", p: 29999, v: "8 GB + 256 GB", os: "android", b: 2, sec: null, t: ["value", "battery"], why: "Dimensity 7400 Ultra with generous memory for the price", ram: 8 },
    { n: "Redmi Note 15", p: 28999, v: "8 GB + 128 GB", os: "android", b: 2, sec: null, t: ["camera", "value"], why: "Snapdragon 6 Gen 3; mainstream all-rounder", ram: 8 },
    { n: "Samsung Galaxy M47", p: 28999, v: "6 GB + 128 GB", os: "android", b: 2, sec: null, t: ["updates", "simple"], why: "Samsung software and service network; check the update promise", ram: 6 },
    { n: "POCO X8", p: 28999, v: "6 GB + 128 GB", os: "android", b: 2, sec: null, t: ["gaming"], why: "Snapdragon 6s Gen 4; performance-leaning", ram: 6 },
    { n: "Motorola Edge 70 Fusion", p: 37999, v: "as listed", os: "android", b: 3, sec: null, t: ["value", "battery", "simple"], why: "91mobiles' best under ₹40,000; clean software", ram: 8 },
    { n: "Motorola Edge 70 Pro", p: 44999, v: "as listed", os: "android", b: 3, sec: 5, t: ["camera", "value"], why: "Best around ₹45,000 per 91mobiles; 3 OS + 5 years security", ram: 8 },
    { n: "Motorola Edge 70 Pro+", p: 47999, v: "12 GB + 256 GB (Sept 2026 price)", os: "android", b: 3, sec: null, t: ["zoom", "camera"], why: "Periscope telephoto under ₹50,000; only 3 OS upgrades", ram: 12, dated: true },
    { n: "OnePlus Nord 6", p: 48999, v: "as listed", os: "android", b: 3, sec: 6, t: ["battery", "gaming", "updates"], why: "Best battery under ₹50,000; 4 OS + 6 years security", ram: 8 },
    { n: "POCO X8 Pro Max", p: 49999, v: "as listed", os: "android", b: 3, sec: null, t: ["gaming"], why: "Best gaming under ₹50,000 per 91mobiles", ram: 12 },
    { n: "iQOO 15", p: 76999, v: "Aug 2026 price", os: "android", b: 4, sec: null, t: ["gaming"], why: "Best performance under ₹1 lakh in Aug 2026 (Snapdragon 8 Elite Gen 5)", ram: 12, dated: true },
    { n: "OPPO Find X9", p: 84999, v: "Aug 2026 price", os: "android", b: 4, sec: null, t: ["camera"], why: "Best cameras under ₹1 lakh in Aug 2026 (Hasselblad tuning)", ram: 12, dated: true },
    { n: "OnePlus 15", p: 85999, v: "Aug 2026 price", os: "android", b: 4, sec: null, t: ["battery", "gaming"], why: "7,300 mAh battery, 165 Hz display", ram: 12, dated: true },
    { n: "Samsung Galaxy S26+", p: 94999, v: "Aug 2026 price", os: "android", b: 4, sec: 7, t: ["updates", "simple", "camera"], why: "Best overall under ₹1 lakh in Aug 2026; seven years of updates", ram: 12, dated: true },
    { n: "iPhone 17", p: 99900, v: "as listed", os: "ios", b: 4, sec: 5, secEst: true, t: ["updates", "simple", "camera", "value"], why: "91mobiles' best iPhone; long support (Apple gives no formal number)", ram: 8 },
    { n: "Samsung Galaxy S26 Ultra", p: 154999, v: "as listed", os: "android", b: 5, sec: 7, t: ["zoom", "camera", "updates"], why: "Best overall Android; seven years of updates", ram: 12 },
    { n: "Vivo X300 Ultra", p: 159999, v: "as listed", os: "android", b: 5, sec: null, t: ["camera", "zoom"], why: "Joint best camera phone; Zeiss, truer-to-life colour", ram: 16 },
    { n: "OPPO Find X9 Ultra", p: 169999, v: "as listed", os: "android", b: 5, sec: null, t: ["camera", "zoom"], why: "Joint best camera phone; Hasselblad, punchier colour", ram: 16 },
    { n: "iPhone 18 Pro", p: 164900, v: "256 GB", os: "ios", b: 5, sec: 5, secEst: true, t: ["camera", "zoom", "updates"], why: "A20 Pro (2 nm), variable-aperture camera", ram: 12 },
    { n: "Samsung Galaxy Z Fold8", p: 179999, v: "from", os: "android", b: 6, sec: null, t: ["foldable"], why: "91mobiles' best foldable", ram: 12 },
    { n: "iPhone Duo", p: 299900, v: "256 GB", os: "ios", b: 6, sec: 5, secEst: true, t: ["foldable"], why: "Apple's first foldable, passport-style", ram: 12 }
  ];
  var BANDS = { 1: "Under ₹20,000", 2: "₹20,000–35,000", 3: "₹35,000–55,000", 4: "₹55,000–1 lakh", 5: "Above ₹1 lakh", 6: "Foldable" };

  var QS = [
    { k: "b", q: "Budget", o: [[1, "Under ₹20k"], [2, "₹20–35k"], [3, "₹35–55k"], [4, "₹55k–1L"], [5, "Above ₹1L"], [6, "A foldable"]] },
    { k: "os", q: "Platform", o: [["any", "No preference"], ["android", "Android"], ["ios", "iPhone"]] },
    { k: "pri", q: "Top priority", o: [["value", "Best all-rounder value"], ["camera", "Camera"], ["zoom", "Zoom photos"], ["battery", "Battery"], ["gaming", "Gaming"], ["updates", "Long software support"]] },
    { k: "yrs", q: "How long will you keep it?", o: [[2, "About 2 years"], [4, "3–4 years"], [6, "5+ years"]] },
    { k: "who", q: "Who is it for?", o: [["me", "Myself"], ["parent", "A parent or elderly user"]] }
  ];
  var ans = { b: 2, os: "any", pri: "value", yrs: 4, who: "me" };

  function renderQuiz() {
    var h = "";
    QS.forEach(function (q) {
      h += '<div class="q" role="group" aria-label="' + esc(q.q) + '"><span>' + esc(q.q) + '</span><div class="opts">';
      q.o.forEach(function (o) {
        h += '<button type="button" data-k="' + q.k + '" data-v="' + o[0] + '" aria-pressed="' + (String(ans[q.k]) === String(o[0])) + '">' + esc(o[1]) + "</button>";
      });
      h += "</div></div>";
    });
    $("quiz").innerHTML = h;
  }
  $("quiz").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-k]");
    if (!b) return;
    var k = b.getAttribute("data-k"), v = b.getAttribute("data-v");
    ans[k] = isNaN(+v) ? v : +v;
    renderQuiz(); pick();
  });

  function score(ph) {
    var s = 0;
    if (ph.t.indexOf(ans.pri) >= 0) s += 5;
    if (ans.pri === "zoom" && ph.t.indexOf("camera") >= 0) s += 1;
    if (ans.who === "parent" && ph.t.indexOf("simple") >= 0) s += 3;
    if (ph.sec != null) { s += ph.sec >= ans.yrs ? 3 : -2; } else { s -= ans.yrs >= 4 ? 1 : 0; }
    if (ans.yrs >= 4 && ph.ram < 8) s -= 2;
    if (ph.dated) s -= 0.5;
    return s;
  }
  function pick() {
    var pool = PHONES.filter(function (p) { return p.b === ans.b && (ans.os === "any" || p.os === ans.os); });
    var out = "";
    if (!pool.length) {
      if (ans.os === "ios" && ans.b <= 3) {
        out = '<div class="pick c4"><h3>No new iPhone in this band</h3><p>In December 2026 the cheapest current iPhone in the Part 10 list is the iPhone 17 at ₹99,900. Two routes fit a smaller budget: <b>a certified refurbished iPhone</b> (Counterpoint says the refurbished iPhone 13 is one of India\'s most preferred models; check battery health and the remaining years of updates), or <b>last year\'s model on an exchange offer</b>. See the refurbished checklist below.</p></div>';
      } else {
        out = '<div class="pick"><h3>Nothing in this band for that platform</h3><p>Try "No preference" or the next band.</p></div>';
      }
      $("picks").innerHTML = out; return;
    }
    pool = pool.map(function (p) { return { p: p, s: score(p) }; }).sort(function (a, b) { return b.s - a.s || a.p.p - b.p.p; }).slice(0, 3);
    pool.forEach(function (r, i) {
      var p = r.p, warn = [];
      if (p.sec == null) warn.push("Update promise not stated in our source: check the brand's policy before buying.");
      else if (p.sec < ans.yrs) warn.push("Security updates (" + p.sec + " years) end before you plan to replace it.");
      if (ans.yrs >= 4 && p.ram < 8) warn.push("The listed price is for a " + p.ram + " GB RAM variant. For 3+ years, pick an 8 GB variant if offered.");
      if (p.dated) warn.push("Price is from an older (" + (p.v.indexOf("Sept") >= 0 ? "Sept" : "Aug") + " 2026) list. Prices rose through 2026.");
      var cpy = p.sec ? inr(p.p / p.sec) + " per supported year" + (p.secEst ? " (estimate; Apple gives no formal number)" : "") : "update years not stated";
      out += '<div class="pick ' + ["c2", "c3", "c1"][i] + '"><h3>' + (i + 1) + ". " + esc(p.n) + ' <span class="price">' + inr(p.p) + "</span></h3>" +
        "<ul><li>" + esc(p.why) + "</li><li>Variant: " + esc(p.v) + "</li><li>" + cpy + "</li></ul>" +
        warn.map(function (w) { return '<p class="warn">⚠ ' + esc(w) + "</p>"; }).join("") + "</div>";
    });
    out += '<p class="note">Band: ' + BANDS[ans.b] + ". Picks and prices from 91mobiles (8–10 Dec 2026 unless marked) and Apple India. Always compare the effective price after bank offers, and read Part 10 before you pay.</p>";
    $("picks").innerHTML = out;
  }

  /* ---------- Calculators ---------- */
  function num(id) { var v = parseFloat($(id).value); return isFinite(v) ? v : 0; }
  function calcCY() {
    var a = num("cy-y1") ? num("cy-p1") / num("cy-y1") : 0, b = num("cy-y2") ? num("cy-p2") / num("cy-y2") : 0;
    $("cy-out").innerHTML = "Phone A: <b>" + inr(a) + "</b>/year &nbsp; Phone B: <b>" + inr(b) + "</b>/year<br>" +
      (a && b ? (a < b ? "Phone A" : "Phone B") + " costs less per year of safe use, by " + inr(Math.abs(a - b)) + "." : "Enter prices and update years.");
  }
  function calcBT() {
    var wh = num("bt-mah") * num("bt-v") / 1000, w = num("bt-w");
    var t = w ? (wh * 0.5) / (w * 0.85) * 60 : 0;
    $("bt-out").innerHTML = "<b>" + wh.toFixed(1) + " Wh</b> of energy." + (w ? "<br>At a steady " + w + " W, 0–50% would take about " + Math.round(t) + " minutes in theory (assuming ~85% efficiency); real phones taper and heat limits speed." : "");
  }
  function sensor(x) { var d = 16 / x, w = d * 0.8, h = d * 0.6; return { d: d, w: w, h: h, a: w * h }; }
  function calcSS() {
    var a = sensor(num("ss-a") || 1), b = sensor(num("ss-b") || 1);
    $("ss-out").innerHTML = "A: ~" + a.w.toFixed(1) + " × " + a.h.toFixed(1) + " mm (" + a.a.toFixed(0) + " mm²)<br>B: ~" + b.w.toFixed(1) + " × " + b.h.toFixed(1) + " mm (" + b.a.toFixed(0) + " mm²)<br>" +
      "<b>" + (Math.max(a.a, b.a) / Math.min(a.a, b.a)).toFixed(1) + "×</b> the area for the bigger sensor, so roughly that much more light per exposure. Approximation for a 4:3 sensor.";
  }
  var IP = {
    IP54: "Dust-protected; splashing water from any direction. Rain and spills, no submersion.",
    IP64: "Dust-tight; splashing water. Rain and spills.",
    IP65: "Dust-tight; low-pressure water jets. A rinse under a tap.",
    IP67: "Dust-tight; immersion to 1 m for 30 minutes in fresh water. Survives an accidental drop into water.",
    IP68: "Dust-tight; immersion beyond 1 m, with depth and time set by the maker (often 1.5–6 m for 30 min). Fresh water, room temperature; not pools, sea or hot showers.",
    IP69: "High-pressure, high-temperature water jets (usually listed alongside IP68). Marketed for monsoon and kitchen use."
  };
  function calcIP() { $("ip-out").textContent = IP[$("ip").value] + " Seals age over time, and most warranties exclude liquid damage."; }
  function calcWI() {
    var close = num("wi-open") + num("wi-in") - num("wi-out"), wk = num("wi-wk") || 1, weekly = num("wi-out") / wk;
    var woi = weekly ? close / weekly : 0, st = (num("wi-open") + num("wi-in")) ? num("wi-out") / (num("wi-open") + num("wi-in")) : 0;
    var flag = woi > 6 ? "Heavy: the channel will need weeks to digest this. Pause sell-in incentives." : woi < 2 ? "Thin: risk of stock-outs at the counter." : "Healthy range for a mainstream model.";
    $("wi-res").innerHTML = "Closing channel stock: <b>" + Math.round(close).toLocaleString("en-IN") + "</b> units<br>Weeks of inventory: <b>" + woi.toFixed(1) + "</b> &nbsp; Sell-through: " + (st * 100).toFixed(0) + "%<br>" + flag;
  }
  function calcGM() {
    var inv = num("gm-inv"), m = num("gm-m") / 100, t = num("gm-t");
    var cogs = inv * t * 12, sales = m < 1 ? cogs / (1 - m) : 0, gm = sales - cogs, g = inv ? gm / inv : 0;
    $("gm-res").innerHTML = "Annual gross margin: <b>" + inr(gm) + "</b><br>GMROI: <b>" + g.toFixed(2) + "</b> (₹ of margin a year per ₹ of stock)<br>Try 10% margin at 1 turn a month vs 7% at 2 turns: speed usually beats margin.";
  }
  ["cy-p1", "cy-y1", "cy-p2", "cy-y2"].forEach(function (id) { $(id).addEventListener("input", calcCY); });
  ["bt-mah", "bt-v", "bt-w"].forEach(function (id) { $(id).addEventListener("input", calcBT); });
  ["ss-a", "ss-b"].forEach(function (id) { $(id).addEventListener("input", calcSS); });
  $("ip").addEventListener("change", calcIP);
  ["wi-open", "wi-in", "wi-out", "wi-wk"].forEach(function (id) { $(id).addEventListener("input", calcWI); });
  ["gm-inv", "gm-m", "gm-t"].forEach(function (id) { $(id).addEventListener("input", calcGM); });

  /* ---------- Market bars (IDC Q3 2026) ---------- */
  var MKT = [["Samsung", 17.7, "+7.9%"], ["vivo", 16.8, "−29.9%"], ["OPPO", 13.3, "−26.5%"], ["Apple", 10.1, "−25.0%"], ["Motorola", 8.8, "−18.4%"], ["Xiaomi", 8.3, "−31.1%"], ["realme", 7.7, "−39.8%"], ["Poco", 4.5, "−20.6%"], ["OnePlus", 2.7, "−14.5%"], ["iQOO", 1.9, "−56.5%"]];
  $("bars").innerHTML = MKT.map(function (r, i) {
    return '<div class="bar ' + (i === 0 ? "c2" : i === 3 ? "c4" : "c1") + '"><span>' + r[0] + '</span><span class="b" style="width:' + (r[1] / 17.7 * 100).toFixed(1) + '%"></span><span class="v">' + r[1] + "% (" + r[2] + ")</span></div>";
  }).join("");

  /* ---------- Checklists ---------- */
  var CL = {
    del: ["Box seal intact; film the unboxing for online orders", "IMEI matches on the box, the phone (*#06#) and the invoice", "GST invoice in your name with model, IMEI and date", "White and black full-screen test: no dead pixels or tint", "Touch works at all edges", "Every camera, flash, speaker, microphone and vibration works", "SIM detected and 5G shows on your network; Wi-Fi and Bluetooth connect", "Charges with the supplied or recommended charger", "IMEI checked on Sanchar Saathi (Know Your Mobile)", "Warranty registered in the brand app; IMEI saved somewhere safe"],
    ref: ["Seller is brand-certified or an established refurbisher", "At least 6 months' written warranty and a stated grade", "IMEI checked on Sanchar Saathi and matches box and invoice", "Previous Google/Apple account removed (no activation lock)", "Battery health checked; below ~85% means budget for a new battery", "Fingerprint or Face ID, all cameras, speakers and both SIMs work", "No burn-in or green lines on the display", "Years of updates still left on this model"],
    old: ["Back up photos, chats and 2FA apps", "Sign out of your Google or Apple account (removes activation lock)", "Remove the SIM and delete any eSIM profile", "Unpair watch and earbuds", "Factory reset", "Note the old IMEI in case of disputes"],
    must: ["At least 4 years of security updates (ideally 6+)", "8 GB RAM if you'll keep it 3+ years", "128 GB UFS storage minimum", "5G bands n78 and n28; works on SA and NSA 5G", "OLED display above ~₹15,000", "OIS on the main camera above ~₹20,000", "IP54 or better", "A service centre you can reach"]
  };
  var store = {};
  try { store = JSON.parse(localStorage.getItem("pm-checks") || "{}") || {}; } catch (e) { store = {}; }
  function save() { try { localStorage.setItem("pm-checks", JSON.stringify(store)); } catch (e) { /* storage unavailable: ticks stay in memory */ } }
  function renderCL() {
    Object.keys(CL).forEach(function (k) {
      var done = 0;
      $("cl-" + k).innerHTML = CL[k].map(function (item, i) {
        var id = k + i, on = !!store[id]; if (on) done++;
        return '<li><label><input type="checkbox" data-id="' + id + '"' + (on ? " checked" : "") + "><span>" + esc(item) + "</span></label></li>";
      }).join("");
      $("p-" + k).textContent = done + " of " + CL[k].length + " done";
    });
  }
  document.addEventListener("change", function (e) {
    var c = e.target;
    if (c && c.matches && c.matches('input[type="checkbox"][data-id]')) { store[c.getAttribute("data-id")] = c.checked; save(); renderCL(); }
  });
  $("cl-reset").addEventListener("click", function () { store = {}; save(); renderCL(); });

  /* ---------- Parts list ---------- */
  function slugify(t) { return String(t).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "note"; }
  var PARTS = [
    [1, "Anatomy of a Smartphone", "anatomy-of-a-smartphone", "The layers, the SoC, sensors, how phones are made, and how to read a spec sheet.", 0],
    [2, "Silicon and Power: Chips, Memory, Modems and Batteries", "silicon-and-power", "2 nm chips, the 2026 memory crisis, India's 5G bands, and mAh vs Wh.", 0],
    [3, "Display, Build and Durability", "display-build-and-durability", "OLED, LTPO, brightness, PWM, IP ratings, repairability and foldables.", 0],
    [4, "Cameras", "cameras", "Sensor size, pixel binning, periscope zoom, OIS and colour science.", 0],
    [5, "Software, Updates and AI", "software-updates-and-ai", "Skins, update promises, bloatware economics and on-device AI.", 0],
    [6, "Product and Price", "product-and-price", "Series ladders, India's price bands, the BOM-to-MRP waterfall, EMI.", 1],
    [7, "Promotion", "promotion", "Launches, creators, IPL, promoters and positioning.", 1],
    [8, "The Market: Value Chain, Policy and the Wider Ecosystem", "the-market", "Smile curve, India Q3 2026, PLI and MPMS, ecosystems.", 1],
    [9, "Fallen Giants: Nokia, BlackBerry, Microsoft and Micromax", "fallen-giants", "Four collapses and the platform-shift pattern behind them.", 1],
    [10, "How to Buy a Phone", "how-to-buy-a-phone", "Budget, needs, non-negotiables, a dated shortlist and checklists.", 2],
    [11, "How to Sell a Phone: The Sales Manager's Playbook", "how-to-sell-a-phone", "Route to market, sell-in vs sell-out, GMROI, schemes and the counter pitch.", 2],
    [12, "The Complete Series (all parts in one PDF)", "the-complete-series", "All eleven parts, glossary, summaries and verification log.", 2]
  ];
  var TR = ["How a phone works", "The business: the 4Ps", "Practical guides"], CC = ["c1", "c2", "c3"];
  var html = "";
  [0, 1, 2].forEach(function (tr) {
    html += '<div class="track">' + TR[tr] + '</div><div class="grid g3">';
    PARTS.filter(function (p) { return p[4] === tr; }).forEach(function (p) {
      var title = "The Pocket Machine " + p[0] + "/12 — " + p[1];
      html += '<div class="card part ' + CC[tr] + '"><div class="num">PART ' + p[0] + " OF 12</div><h3>" + esc(p[1]) + "</h3><p>" + esc(p[3]) + '</p><div class="links"><a href="../#/note/' + slugify(title) + '">Read note</a><a href="../pdfs/pocket-machine-' + p[0] + "-of-12-" + p[2] + '.pdf">PDF</a></div></div>';
    });
    html += "</div>";
  });
  $("partlist").innerHTML = html;

  renderQuiz(); pick(); calcCY(); calcBT(); calcSS(); calcIP(); calcWI(); calcGM(); renderCL();
})();
