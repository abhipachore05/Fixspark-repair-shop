const CONFIG = {
  phone: "919999999999"
};

const $ = id => document.getElementById(id);
const rs = n => "₹" + Math.round(n).toLocaleString("en-IN");
const el = (tag, text, cls) => {
  const e = document.createElement(tag);
  if (text !== undefined) e.textContent = text;
  if (cls) e.className = cls;
  return e;
};
const load = (k, fb = null) => { try { return JSON.parse(localStorage.getItem(k)) ?? fb; } catch { return fb; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

function initDB() {
  let db = load("fixspark_db");
  if (!db || !Array.isArray(db)) {
    const now = new Date(), y = now.getFullYear(), m = now.getMonth();
    const iso = (yr, mo, dy) => new Date(yr, mo, dy).toISOString().slice(0, 10);
    db = [
      { id: 1, date: iso(y, m, Math.max(1, now.getDate() - 2)), customer: "Amit Joshi", device: "iPhone 14", problem: "Display replacement", amount: 8500, status: "Completed" },
      { id: 2, date: iso(y, m, Math.max(1, now.getDate() - 1)), customer: "Sneha Pawar", device: "Samsung S23", problem: "Battery replacement", amount: 2200, status: "Completed" },
      { id: 3, date: iso(y, m, now.getDate()), customer: "Rohan Kale", device: "OnePlus 11", problem: "Charging port", amount: 950, status: "Pending" },
      { id: 4, date: iso(y, Math.max(0, m - 1), 14), customer: "Priya Deshmukh", device: "HP Pavilion 15", problem: "SSD upgrade", amount: 3400, status: "Completed" },
      { id: 5, date: iso(y, Math.max(0, m - 2), 9), customer: "Vikas More", device: "Sony Bravia TV", problem: "Power board", amount: 4200, status: "Completed" },
      { id: 6, date: iso(y - 1, 10, 20), customer: "Kiran Shinde", device: "Redmi Note 12", problem: "Screen damage", amount: 1800, status: "Completed" }
    ];
    save("fixspark_db", db);
  }
  return db;
}

const session = load("fixspark_session");

if ($("cust-form")) {
  $("tab-cust").onclick = () => {
    $("tab-cust").classList.add("on"); $("tab-owner").classList.remove("on");
    $("cust-form").hidden = false; $("owner-form").hidden = true;
  };
  $("tab-owner").onclick = () => {
    $("tab-owner").classList.add("on"); $("tab-cust").classList.remove("on");
    $("owner-form").hidden = false; $("cust-form").hidden = true;
  };
  $("cust-form").onsubmit = e => {
    e.preventDefault();
    save("fixspark_session", { role: "customer", name: $("c-name").value.trim(), phone: $("c-phone").value.trim() });
    location.href = "home.html";
  };
  $("owner-form").onsubmit = e => {
    e.preventDefault();
    if ($("o-user").value.trim() === "admin" && $("o-pass").value.trim() === "fixspark123") {
      save("fixspark_session", { role: "owner", name: "Shop Owner" });
      location.href = "dashboard.html";
    } else {
      $("o-err").hidden = false;
    }
  };
} else {
  if (session && session.role === "owner" && $("nav-dash")) {
    $("nav-dash").hidden = false;
  }
  if ($("burger")) {
    $("burger").onclick = () => $("nav-links").classList.toggle("open");
  }
  if ($("logout-btn")) {
    $("logout-btn").onclick = () => {
      save("fixspark_session", null);
      location.href = "index.html";
    };
  }
}

if ($("brand-grid")) {
  const LOGOS = {
    Samsung: '<svg viewBox="0 0 140 40"><rect width="140" height="40" rx="20" fill="#1428A0"/><text x="70" y="25" text-anchor="middle" fill="#fff" font-size="14" font-weight="800" font-family="sans-serif">SAMSUNG</text></svg>',
    Apple: '<svg viewBox="0 0 100 40"><circle cx="50" cy="22" r="11" fill="#0F172A"/><circle cx="59" cy="18" r="4.5" fill="#fff"/><path d="M50 11q2-6 7-7-2 6-7 7z" fill="#0F172A"/></svg>',
    Xiaomi: '<svg viewBox="0 0 100 40"><rect x="30" y="4" width="40" height="32" rx="8" fill="#FF6900"/><text x="50" y="25" text-anchor="middle" fill="#fff" font-size="15" font-weight="800" font-family="sans-serif">mi</text></svg>',
    Vivo: '<svg viewBox="0 0 120 40"><text x="60" y="27" text-anchor="middle" fill="#415FFF" font-size="24" font-weight="800" font-family="sans-serif">vivo</text></svg>',
    Oppo: '<svg viewBox="0 0 120 40"><text x="60" y="27" text-anchor="middle" fill="#008A47" font-size="24" font-weight="800" font-family="sans-serif">oppo</text></svg>',
    OnePlus: '<svg viewBox="0 0 140 40"><rect x="20" y="6" width="28" height="28" stroke="#EB0028" stroke-width="3" fill="none"/><text x="34" y="26" text-anchor="middle" fill="#EB0028" font-size="15" font-weight="800" font-family="sans-serif">1+</text><text x="90" y="25" text-anchor="middle" fill="#0F172A" font-size="13" font-weight="700" font-family="sans-serif">OnePlus</text></svg>',
    Realme: '<svg viewBox="0 0 120 40"><rect x="10" y="8" width="100" height="24" rx="6" fill="#FFC915"/><text x="60" y="25" text-anchor="middle" fill="#0F172A" font-size="13" font-weight="800" font-family="sans-serif">realme</text></svg>',
    Motorola: '<svg viewBox="0 0 100 40"><circle cx="50" cy="20" r="15" fill="#0F172A"/><text x="50" y="26" text-anchor="middle" fill="#fff" font-size="17" font-weight="800" font-family="sans-serif">M</text></svg>',
    HP: '<svg viewBox="0 0 100 40"><circle cx="50" cy="20" r="15" fill="#0096D6"/><text x="50" y="25" text-anchor="middle" fill="#fff" font-size="15" font-weight="800" font-family="sans-serif">hp</text></svg>',
    Dell: '<svg viewBox="0 0 100 40"><circle cx="50" cy="20" r="16" fill="#007DB8"/><text x="50" y="25" text-anchor="middle" fill="#fff" font-size="11" font-weight="800" font-family="sans-serif">DELL</text></svg>',
    Lenovo: '<svg viewBox="0 0 120 40"><rect x="15" y="8" width="90" height="24" fill="#E2231A"/><text x="60" y="25" text-anchor="middle" fill="#fff" font-size="13" font-weight="800" font-family="sans-serif">Lenovo</text></svg>',
    Asus: '<svg viewBox="0 0 120 40"><text x="60" y="27" text-anchor="middle" fill="#00539B" font-size="22" font-weight="800" font-family="sans-serif">ASUS</text></svg>',
    Acer: '<svg viewBox="0 0 120 40"><text x="60" y="27" text-anchor="middle" fill="#65A30D" font-size="23" font-weight="800" font-family="sans-serif">acer</text></svg>',
    LG: '<svg viewBox="0 0 100 40"><circle cx="50" cy="20" r="15" fill="#A50034"/><text x="50" y="25" text-anchor="middle" fill="#fff" font-size="13" font-weight="800" font-family="sans-serif">LG</text></svg>',
    Sony: '<svg viewBox="0 0 120 40"><text x="60" y="27" text-anchor="middle" fill="#0F172A" font-size="21" font-weight="800" font-family="sans-serif">SONY</text></svg>',
    TCL: '<svg viewBox="0 0 100 40"><rect x="20" y="8" width="60" height="24" fill="#E60012"/><text x="50" y="25" text-anchor="middle" fill="#fff" font-size="13" font-weight="800" font-family="sans-serif">TCL</text></svg>'
  };

  const IMG = {
    Mobile: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=80",
    Laptop: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=500&q=80",
    TV: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=500&q=80"
  };

  const DATA = {
    Mobile: {
      brands: ["Samsung","Apple","Xiaomi","Vivo","Oppo","OnePlus","Realme","Motorola"],
      parts: { Display: 1500, Battery: 800, "Charging port": 400, Camera: 900, Speaker: 350, "Back panel": 500, Motherboard: 1500 },
      models: {
        Samsung: ["Galaxy S24 Ultra", "Galaxy A55 5G"],
        Apple: ["iPhone 15 Pro", "iPhone 14"],
        Xiaomi: ["Redmi Note 13 Pro", "Xiaomi 14"],
        Vivo: ["Vivo V30 Pro", "Vivo T3 5G"],
        Oppo: ["Oppo Reno 11", "Oppo F25 Pro"],
        OnePlus: ["OnePlus 12R", "OnePlus Nord CE4"],
        Realme: ["Realme 12 Pro+", "Realme Narzo 70"],
        Motorola: ["Moto Edge 50", "Moto G84 5G"]
      }
    },
    Laptop: {
      brands: ["HP","Dell","Lenovo","Asus","Acer","Apple"],
      parts: { Screen: 3500, Battery: 1800, Keyboard: 900, Hinge: 700, "SSD upgrade": 2200, "Cooling fan": 800, Motherboard: 2500 },
      models: {
        HP: ["Pavilion 15", "Victus Gaming"],
        Dell: ["Inspiron 15", "Latitude 5420"],
        Lenovo: ["IdeaPad Slim 3", "ThinkPad E14"],
        Asus: ["VivoBook 15", "TUF Gaming F15"],
        Acer: ["Aspire 5", "Nitro V"],
        Apple: ["MacBook Air M2", "MacBook Pro 14"]
      }
    },
    TV: {
      brands: ["Samsung","LG","Sony","Xiaomi","TCL"],
      parts: { Backlight: 1500, "Power board": 1200, "Main board": 2500, Speaker: 600, "Remote sensor": 300 },
      models: {
        Samsung: ["Crystal 4K 43\"", "QLED 55\""],
        LG: ["WebOS Smart 43\"", "NanoCell 50\""],
        Sony: ["Bravia X74L 43\"", "Bravia X82L 55\""],
        Xiaomi: ["Smart TV X 43\"", "TV A 32\""],
        TCL: ["P635 4K 43\"", "C645 QLED 55\""]
      }
    }
  };

  function showBrand(type, brand) {
    const out = $("brand-detail");
    const h = el("h2", brand + " " + type + " models");
    const grid = el("div", "", "model-grid");
    (DATA[type].models[brand] || []).forEach(m => {
      const c = el("div", "", "card");
      const im = el("img", "", "card-img"); im.src = IMG[type]; im.alt = m; im.loading = "lazy";
      const chips = el("div");
      ["Display", "Battery", "Charging"].forEach(k => chips.append(el("span", k, "chip")));
      const btn = el("a", "Book repair", "btn btn-sm");
      btn.href = "booking.html?device=" + encodeURIComponent(type) + "&model=" + encodeURIComponent(brand + " " + m);
      btn.style.marginTop = "12px";
      c.append(im, el("h3", m), chips, document.createElement("br"), btn);
      grid.append(c);
    });
    const wrap = el("div", "", "card table-scroll");
    const t = el("table");
    t.innerHTML = "<tr><th>Spare part</th><th>Starting estimate</th></tr>";
    Object.entries(DATA[type].parts).forEach(([k, v]) => {
      const r = t.insertRow();
      r.insertCell().textContent = k;
      r.insertCell().textContent = rs(v);
    });
    wrap.append(t);
    out.replaceChildren(h, grid, wrap);
    out.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function showType(type) {
    [...$("cat-tabs").children].forEach(b => b.classList.toggle("on", b.textContent === type));
    $("brand-detail").replaceChildren();
    $("brand-grid").replaceChildren(...DATA[type].brands.map(b => {
      const card = el("button", "", "card brand-card");
      card.type = "button";
      card.innerHTML = LOGOS[b] || "";
      card.append(el("h3", b));
      card.onclick = () => showBrand(type, b);
      return card;
    }));
  }

  Object.keys(DATA).forEach(k => {
    const b = el("button", k);
    b.onclick = () => showType(k);
    $("cat-tabs").append(b);
  });
  showType("Mobile");
}

if ($("booking-form")) {
  const params = new URLSearchParams(location.search);
  if (params.get("device")) {
    const map = { Mobile: 0, Laptop: 1, TV: 2 };
    if (map[params.get("device")] !== undefined) $("b-dev").selectedIndex = map[params.get("device")];
  }
  if (params.get("model")) $("b-msg").value = params.get("model");
  if (session && session.role === "customer") {
    $("b-name").value = session.name || "";
    $("b-phone").value = session.phone || "";
    const hist = load("bk_" + session.phone, []);
    if (hist.length) {
      $("cust-history-card").hidden = false;
      $("cust-history").replaceChildren(...hist.map(x => el("li", x)));
    }
  }
  function calc() {
    const v = Number($("b-dev").value) * Number($("b-prob").value);
    $("est-price").textContent = rs(v * 0.85) + " - " + rs(v * 1.25);
    return Math.round(v);
  }
  $("b-dev").onchange = $("b-prob").onchange = calc;
  calc();

  $("booking-form").onsubmit = e => {
    e.preventDefault();
    const dev = $("b-dev").selectedOptions[0].text;
    const prob = $("b-prob").selectedOptions[0].text;
    const est = calc();
    const name = $("b-name").value.trim();
    const phone = $("b-phone").value.trim();
    const msg = $("b-msg").value.trim();

    const db = initDB();
    db.unshift({
      id: Date.now(), date: new Date().toISOString().slice(0, 10),
      customer: name, device: dev + (msg ? " - " + msg : ""),
      problem: prob, amount: est, status: "Pending"
    });
    save("fixspark_db", db);

    if (session && session.role === "customer") {
      const k = "bk_" + session.phone;
      const h = load(k, []);
      h.unshift(new Date().toLocaleDateString("en-IN") + ": " + dev + " (" + prob + ")");
      save(k, h);
      $("cust-history-card").hidden = false;
      $("cust-history").replaceChildren(...h.map(x => el("li", x)));
    }

    const text = ["FixSpark repair booking", "Name: " + name, "Phone: " + phone, "Device: " + dev, "Problem: " + prob, "Service: " + $("b-type").value, "Details: " + msg].join("\n");
    window.open("https://wa.me/" + CONFIG.phone + "?text=" + encodeURIComponent(text), "_blank");
  };
}

if ($("owner-table")) {
  let chartMode = "monthly";
  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  $("w-date").value = new Date().toISOString().slice(0, 10);

  function render() {
    const db = initDB();
    const now = new Date();
    const years = [...new Set([now.getFullYear(), now.getFullYear() - 1, ...db.map(r => Number(r.date.slice(0, 4)))])].sort((a,b) => b - a);
    const fy = $("f-year");
    const curY = Number(fy.value) || now.getFullYear();
    fy.replaceChildren(...years.map(y => { const o = el("option", String(y)); o.value = y; return o; }));
    fy.value = years.includes(curY) ? curY : years[0];
    const selY = Number(fy.value);
    const selM = $("f-month").value;
    const wkStart = new Date(now); wkStart.setDate(now.getDate() - 7);

    let wk = 0, mo = 0, yr = 0, all = 0;
    db.forEach(r => {
      const d = new Date(r.date), a = Number(r.amount) || 0;
      all += a;
      if (d.getFullYear() === selY) yr += a;
      if (d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth()) mo += a;
      if (d >= wkStart) wk += a;
    });
    $("kpi-week").textContent = rs(wk);
    $("kpi-month").textContent = rs(mo);
    $("kpi-year").textContent = rs(yr);
    $("kpi-all").textContent = rs(all);

    const chart = $("bar-chart");
    let labels = [], vals = [];
    if (chartMode === "monthly") {
      labels = MONTHS; vals = Array(12).fill(0);
      db.forEach(r => { const d = new Date(r.date); if (d.getFullYear() === selY) vals[d.getMonth()] += Number(r.amount) || 0; });
    } else {
      labels = years.slice().reverse().map(String);
      vals = labels.map(y => db.filter(r => r.date.startsWith(y)).reduce((s, r) => s + (Number(r.amount) || 0), 0));
    }
    const maxV = Math.max(...vals, 1);
    chart.replaceChildren(...labels.map((lbl, i) => {
      const col = el("div", "", "bar-col");
      const v = el("span", vals[i] > 0 ? "₹" + Math.round(vals[i]/1000) + "k" : "", "bar-val");
      const f = el("div", "", "bar-fill"); f.style.height = Math.round((vals[i] / maxV) * 80) + "%";
      col.append(v, f, el("span", lbl, "bar-lbl"));
      return col;
    }));

    const rows = db.filter(r => {
      const d = new Date(r.date);
      if (d.getFullYear() !== selY) return false;
      if (selM !== "all" && d.getMonth() !== Number(selM)) return false;
      return true;
    });
    const tb = $("owner-table").querySelector("tbody");
    tb.replaceChildren(...rows.map(r => {
      const tr = el("tr");
      tr.append(el("td", r.date), el("td", r.customer), el("td", r.device), el("td", r.problem), el("td", rs(r.amount)));
      const td = el("td");
      const b = el("button", r.status, "status-btn " + (r.status === "Completed" ? "done" : "pend"));
      b.onclick = () => {
        save("fixspark_db", initDB().map(i => i.id === r.id ? { ...i, status: i.status === "Completed" ? "Pending" : "Completed" } : i));
        render();
      };
      td.append(b); tr.append(td);
      return tr;
    }));
  }

  $("f-year").onchange = $("f-month").onchange = render;
  document.querySelectorAll("[data-chart]").forEach(b => b.onclick = () => {
    chartMode = b.dataset.chart;
    document.querySelectorAll("[data-chart]").forEach(x => x.classList.toggle("on", x === b));
    render();
  });
  $("walkin-form").onsubmit = e => {
    e.preventDefault();
    const db = initDB();
    db.unshift({
      id: Date.now(), date: $("w-date").value,
      customer: $("w-name").value.trim(), device: $("w-device").value.trim(),
      problem: $("w-problem").value.trim(), amount: Number($("w-amount").value), status: "Completed"
    });
    save("fixspark_db", db);
    $("walkin-form").reset();
    $("w-date").value = new Date().toISOString().slice(0, 10);
    render();
  };
  render();
}
