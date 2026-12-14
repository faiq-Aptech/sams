/* =========================================================
   SAMS — School Attendance Management System
   Vanilla JS single-page app (hash routing + localStorage)
   ========================================================= */
(() => {
  "use strict";

  /* ---------------- ICONS (inline SVG) ---------------- */
  const ICONS = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    "user-check": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/>',
    "calendar-check": '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="m9 16 2 2 4-4"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    wallet: '<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
    "bar-chart": '<line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    sparkles: '<path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z"/><path d="M19 17l.7 2.1L22 20l-2.3.9L19 23l-.7-2.1L16 20l2.3-.9z"/>',
    menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    sun: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
    bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    "chevron-down": '<polyline points="6 9 12 15 18 9"/>',
    "chevron-left": '<polyline points="15 18 9 12 15 6"/>',
    "chevron-right": '<polyline points="9 18 15 12 9 6"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    "file-plus": '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M12 18v-6"/><path d="M9 15h6"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    "trend-up": '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
    "trend-down": '<polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    "check-circle": '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    "alert-circle": '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
    info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',
    mail: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="8" y1="16" x2="13" y2="16"/>',
    whatsapp: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M9 10c0 3 2 5 5 5l1-1.5-2-1-1 1c-1 0-2-1-2-2l1-1-1-2z"/>',
    send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
    printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  };

  const icon = (name, cls = "") =>
    `<svg class="${cls}" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;

  const hydrateIcons = (root = document) =>
    root.querySelectorAll("i[data-icon]").forEach((el) => {
      el.outerHTML = icon(el.dataset.icon);
    });

  /* ---------------- HELPERS ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (n) => Number(n).toLocaleString("en-US");
  const money = (n) => "Rs " + fmt(n);
  const todayISO = () => new Date().toISOString().slice(0, 10);
  const initials = (name) => name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  const AV_COLORS = ["#6366f1", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981", "#0ea5e9", "#ef4444", "#14b8a6"];
  const avColor = (s) => AV_COLORS[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % AV_COLORS.length];
  const avatar = (name, lg = false) =>
    `<span class="avatar ${lg ? "avatar--lg" : ""}" style="background:${avColor(name)}">${esc(initials(name))}</span>`;

  // Deterministic random so demo data is stable across reloads
  let seed = 42;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const pick = (arr) => arr[Math.floor(rand() * arr.length)];
  const between = (a, b) => Math.floor(rand() * (b - a + 1)) + a;

  /* ---------------- STORAGE ---------------- */
  const store = {
    get(key, fallback) {
      try {
        const v = localStorage.getItem("sams_" + key);
        return v ? JSON.parse(v) : fallback;
      } catch {
        return fallback;
      }
    },
    set(key, val) {
      try { localStorage.setItem("sams_" + key, JSON.stringify(val)); } catch { /* storage full / disabled */ }
    },
  };

  /* ---------------- DEMO DATA ---------------- */
  const FIRST = ["Ali", "Ahmed", "Hamza", "Usman", "Bilal", "Zain", "Hassan", "Fatima", "Ayesha", "Zainab", "Maryam", "Hira", "Sana", "Iqra", "Areeba", "Saad", "Omar", "Talha", "Noor", "Mahnoor", "Abdullah", "Hafsa", "Rida", "Daniyal"];
  const LAST = ["Khan", "Ahmed", "Malik", "Raza", "Hussain", "Sheikh", "Butt", "Qureshi", "Siddiqui", "Chaudhry", "Iqbal", "Javed", "Aslam", "Mirza"];
  const CLASSES = ["Grade 6-A", "Grade 6-B", "Grade 7-A", "Grade 7-B", "Grade 8-A", "Grade 9-A", "Grade 10-A"];
  const SUBJECTS = ["Mathematics", "English", "Physics", "Chemistry", "Biology", "Urdu", "Computer Science", "Islamiat"];

  function seedStudents() {
    seed = 42;
    const list = [];
    for (let i = 1; i <= 84; i++) {
      const first = pick(FIRST);
      const name = `${first} ${pick(LAST)}`;
      const girl = ["Fatima", "Ayesha", "Zainab", "Maryam", "Hira", "Sana", "Iqra", "Areeba", "Noor", "Mahnoor", "Hafsa", "Rida"].includes(first);
      list.push({
        id: "STU-" + String(1000 + i),
        name,
        gender: girl ? "Female" : "Male",
        cls: CLASSES[(i - 1) % CLASSES.length],
        roll: Math.ceil(i / CLASSES.length),
        phone: "03" + between(0, 4) + between(1, 9) + "-" + between(1000000, 9999999),
        guardian: pick(FIRST.slice(0, 7)) + " " + name.split(" ")[1],
        attendance: between(72, 99),
        status: rand() > 0.08 ? "Active" : "Inactive",
      });
    }
    return list;
  }

  function seedTeachers() {
    seed = 7;
    return SUBJECTS.map((sub, i) => ({
      id: "TCH-" + (200 + i),
      name: `${pick(["Mr.", "Ms."])} ${pick(FIRST)} ${pick(LAST)}`,
      subject: sub,
      classes: between(2, 5),
      exp: between(3, 18),
      email: `teacher${i + 1}@sams.edu.pk`,
      rating: (4 + rand()).toFixed(1),
    }));
  }

  const state = {
    students: store.get("students", null) || seedStudents(),
    teachers: seedTeachers(),
    attendance: store.get("attendance", {}), // { "YYYY-MM-DD|Class": { studentId: "P"|"A"|"L" } }
    fees: store.get("fees", null),
    issuedFees: store.get("issuedFees", []),
    settings: {
      theme: "light", collapsed: false, name: "Admin", school: "SAMS Public School", emailAlerts: true, smsAlerts: false, autoSave: true,
      address: "Main Boulevard, Lahore", schoolPhone: "042-1234567",
      bankName: "Demo Bank Ltd.", bankAccount: "0000-0000000000", lateFee: 500,
      ...store.get("settings", {}),
    },
    vouchersSent: store.get("vouchersSent", {}), // { studentId: ISO timestamp }
};  if (!store.get("students", null)) store.set("students", state.students);

  // Classes: [{ name, room, teacher (teacher id) }] — CLASSES (names) is kept in sync in place
  state.classes = store.get("classes", null) ||
    CLASSES.map((name, i) => ({ name, room: String(101 + i), teacher: state.teachers[i % state.teachers.length].id }));
  const syncClassNames = () => CLASSES.splice(0, CLASSES.length, ...state.classes.map((c) => c.name));
  const saveClasses = () => { store.set("classes", state.classes); syncClassNames(); };
  syncClassNames();

  if (!state.fees) {
    seed = 99;
    state.fees = state.students.map((s) => {
      const total = 12000;
      const r = rand();
      const paid = r > 0.35 ? total : r > 0.15 ? between(4, 9) * 1000 : 0;
      return { id: s.id, total, paid, due: `2026-12-${String(between(5, 28)).padStart(2, "0")}` };
    });
    store.set("fees", state.fees);
  }

  const saveStudents = () => store.set("students", state.students);
  const saveSettings = () => store.set("settings", state.settings);

  /* ---------------- UI: TOAST / MODAL ---------------- */
  function toast(msg, type = "success") {
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.innerHTML = icon(type === "error" ? "alert-circle" : type === "info" ? "info" : "check-circle") + `<span>${esc(msg)}</span>`;
    $("#toasts").appendChild(el);
    setTimeout(() => { el.classList.add("hide"); setTimeout(() => el.remove(), 220); }, 3000);
  }

  const modal = $("#modal");
  let lastFocus = null;
  function openModal(title, html, onMount) {
    lastFocus = document.activeElement;
    $(".modal__dialog").classList.remove("modal__dialog--wide");
    $("#modalTitle").textContent = title;
    $("#modalBody").innerHTML = html;
    hydrateIcons($("#modalBody"));
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    onMount && onMount($("#modalBody"));
    setTimeout(() => ($("#modalBody input, #modalBody select, #modalBody button") || {}).focus?.(), 50);
  }
  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    lastFocus?.focus?.();
  }
  modal.addEventListener("click", (e) => e.target.closest("[data-close]") && closeModal());

  function confirmDialog(text, onYes) {
    openModal("Please confirm", `<p style="color:var(--text-2)">${esc(text)}</p>
      <div class="form-actions"><button class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--danger" id="cfmYes">Delete</button></div>`,
      (b) => $("#cfmYes", b).addEventListener("click", () => { closeModal(); onYes(); }));
  }

  /* ---------------- CHARTS (SVG) ---------------- */
  const tip = document.createElement("div");
  tip.className = "chart-tip";
  document.body.appendChild(tip);
  document.addEventListener("mousemove", (e) => {
    const t = e.target.closest?.("[data-tip]");
    if (t) {
      tip.textContent = t.dataset.tip;
      tip.style.opacity = 1;
      tip.style.left = e.clientX + 12 + "px";
      tip.style.top = e.clientY - 34 + "px";
    } else tip.style.opacity = 0;
  });

  function lineChart(el, labels, series, { max = 100, suffix = "%" } = {}) {
    const W = el.clientWidth || 600, H = el.clientHeight || 280;
    const p = { t: 16, r: 16, b: 28, l: 36 };
    const iw = W - p.l - p.r, ih = H - p.t - p.b;
    const x = (i) => p.l + (iw * i) / (labels.length - 1);
    const y = (v) => p.t + ih - (ih * v) / max;
    let g = "";
    for (let i = 0; i <= 4; i++) {
      const v = (max / 4) * i;
      g += `<line class="grid-line" x1="${p.l}" x2="${W - p.r}" y1="${y(v)}" y2="${y(v)}"/><text x="${p.l - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
    }
    labels.forEach((l, i) => (g += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${l}</text>`));
    let defs = "", paths = "";
    series.forEach((s, si) => {
      const pts = s.data.map((v, i) => [x(i), y(v)]);
      // smooth curve via cardinal-ish bezier
      let d = `M${pts[0][0]},${pts[0][1]}`;
      for (let i = 1; i < pts.length; i++) {
        const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], cx = (x0 + x1) / 2;
        d += ` C${cx},${y0} ${cx},${y1} ${x1},${y1}`;
      }
      const id = `lg${si}${Math.random().toString(36).slice(2, 6)}`;
      defs += `<linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${s.color}" stop-opacity=".25"/><stop offset="1" stop-color="${s.color}" stop-opacity="0"/></linearGradient>`;
      if (s.fill) paths += `<path d="${d} L${x(pts.length - 1)},${p.t + ih} L${p.l},${p.t + ih}Z" fill="url(#${id})"/>`;
      paths += `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2.5" stroke-linecap="round" ${s.dash ? 'stroke-dasharray="6 5"' : ""}/>`;
      pts.forEach(([px, py], i) =>
        (paths += `<circle cx="${px}" cy="${py}" r="4" fill="var(--surface)" stroke="${s.color}" stroke-width="2" data-tip="${s.name} · ${labels[i]}: ${s.data[i]}${suffix}" style="cursor:pointer"/>`));
    });
    el.innerHTML = `<svg width="${W}" height="${H}"><defs>${defs}</defs>${g}${paths}</svg>`;
  }

  function barChart(el, labels, series, { max = 100, suffix = "%" } = {}) {
    const W = el.clientWidth || 600, H = el.clientHeight || 280;
    const p = { t: 16, r: 10, b: 28, l: 36 };
    const iw = W - p.l - p.r, ih = H - p.t - p.b;
    const y = (v) => p.t + ih - (ih * v) / max;
    const group = iw / labels.length;
    const bw = Math.min(18, (group * 0.6) / series.length);
    let g = "";
    for (let i = 0; i <= 4; i++) {
      const v = (max / 4) * i;
      g += `<line class="grid-line" x1="${p.l}" x2="${W - p.r}" y1="${y(v)}" y2="${y(v)}"/><text x="${p.l - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
    }
    labels.forEach((l, i) => {
      const cx = p.l + group * i + group / 2;
      g += `<text x="${cx}" y="${H - 8}" text-anchor="middle">${l}</text>`;
      series.forEach((s, si) => {
        const bx = cx - (bw * series.length) / 2 - 2 + si * (bw + 4);
        const v = s.data[i];
        g += `<rect x="${bx}" y="${y(v)}" width="${bw}" height="${p.t + ih - y(v)}" rx="4" fill="${s.color}" data-tip="${s.name} · ${l}: ${v}${suffix}" style="cursor:pointer"><animate attributeName="height" from="0" to="${p.t + ih - y(v)}" dur=".5s"/><animate attributeName="y" from="${p.t + ih}" to="${y(v)}" dur=".5s"/></rect>`;
      });
    });
    el.innerHTML = `<svg width="${W}" height="${H}">${g}</svg>`;
  }

  function donut(el, parts, centerText, sub) {
    const size = 180, r = 70, c = 2 * Math.PI * r, total = parts.reduce((a, b) => a + b.value, 0) || 1;
    let off = 0, arcs = "";
    parts.forEach((pt) => {
      const len = (pt.value / total) * c;
      arcs += `<circle r="${r}" cx="${size / 2}" cy="${size / 2}" fill="none" stroke="${pt.color}" stroke-width="22" stroke-dasharray="${len} ${c - len}" stroke-dashoffset="${-off}" transform="rotate(-90 ${size / 2} ${size / 2})" data-tip="${pt.label}: ${fmt(pt.value)}" style="cursor:pointer"/>`;
      off += len;
    });
    el.innerHTML = `<div class="donut-wrap"><svg class="chart" width="${size}" height="${size}" style="height:${size}px;width:${size}px">
      <circle r="${r}" cx="${size / 2}" cy="${size / 2}" fill="none" stroke="var(--surface-2)" stroke-width="22"/>${arcs}
      <text class="donut-center" x="50%" y="50%" text-anchor="middle" dy="2">${centerText}</text>
      <text class="donut-sub" x="50%" y="50%" text-anchor="middle" dy="20">${sub}</text></svg>
      <div class="donut-legend">${parts.map((p) => `<div><span><i style="background:${p.color}"></i>${p.label}</span><b>${fmt(p.value)}</b></div>`).join("")}</div></div>`;
  }

  /* ---------------- COMPUTED ---------------- */
  const attKey = (date, cls) => `${date}|${cls}`;
  function todayStats() {
    const date = todayISO();
    let P = 0, A = 0, L = 0, marked = 0;
    CLASSES.forEach((c) => {
      const rec = state.attendance[attKey(date, c)];
      if (!rec) return;
      Object.values(rec).forEach((s) => { marked++; s === "P" ? P++ : s === "A" ? A++ : L++; });
    });
    // fall back to a realistic estimate if nothing is marked yet
    if (!marked) {
      const total = state.students.filter((s) => s.status === "Active").length;
      P = Math.round(total * 0.91); L = Math.round(total * 0.03); A = total - P - L;
    }
    return { P, A, L, total: P + A + L, marked };
  }

  /* =========================================================
     PAGES
     ========================================================= */
  const pageHead = (crumb, title, sub, actions = "") =>
    `<div class="page-head"><div><div class="breadcrumb">SAMS / <b>${crumb}</b></div><h1>${title}</h1><p>${sub}</p></div><div class="page-actions">${actions}</div></div>`;
    const statCard = (label, value, ic, tone, trend, up = true, note = "vs last month") => `
    <div class="card stat">
      <div class="stat__top"><div><div class="stat__label">${label}</div><div class="stat__value">${value}</div></div>
      <div class="stat__icon tone-${tone}">${icon(ic)}</div></div>
      <div class="stat__foot"><span class="trend trend--${up ? "up" : "down"}">${icon(up ? "trend-up" : "trend-down")}${trend}</span>${note}</div>
    </div>`;

  /* ---------- DASHBOARD ---------- */
  function renderDashboard(root) {
    const st = todayStats();
    const active = state.students.filter((s) => s.status === "Active").length;
    const collected = state.fees.reduce((a, f) => a + f.paid, 0);
    const pct = Math.round((st.P / (st.total || 1)) * 1000) / 10;
    const d = new Date();
    const hr = d.getHours();
    const greet = hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : "Good evening";
    const top = [...state.students].sort((a, b) => b.attendance - a.attendance).slice(0, 5);

    root.innerHTML = `
      <section class="welcome">
        <div>
          <div class="welcome__date">${d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}</div>
          <h2>${greet}, ${esc(state.settings.name)} 👋</h2>
          <p>${st.marked ? `Attendance marked for ${st.marked} students today.` : "Today's attendance hasn't been marked yet — start with your first class."} Here's what's happening at ${esc(state.settings.school)}.</p>
        </div>
        <a href="#attendance" class="btn">${icon("calendar-check")}Mark Attendance</a>
      </section>

      <div class="grid grid--stats">
        ${statCard("Total Students", fmt(state.students.length), "users", "primary", "4.2%")}
        ${statCard("Teaching Staff", fmt(state.teachers.length), "user-check", "info", "2", true, "new this term")}
        ${statCard("Today's Attendance", pct + "%", "calendar-check", "success", "1.8%", true, "vs yesterday")}
        ${statCard("Fees Collected", money(collected), "wallet", "warning", "3.1%", false)}
      </div>

      <div class="grid grid--2-1 mt">
        <div class="card">
          <div class="card__head"><div><h3>Attendance Overview</h3><p>Average daily attendance</p></div>
            <div class="segmented" id="rangeSeg"><button class="active" data-r="week">Week</button><button data-r="month">Month</button><button data-r="year">Year</button></div></div>
          <div class="card__body">
            <div class="chart-legend"><span><i style="background:#6366f1"></i>Students</span><span><i style="background:#10b981"></i>Teachers</span></div>
            <div class="chart" id="lineChart"></div>
          </div>
        </div>
        <div class="card">
          <div class="card__head"><div><h3>Today's Status</h3><p>${st.marked ? "Live from marked registers" : "Estimated"}</p></div></div>
          <div class="card__body" id="donutChart"></div>
        </div>
      </div>

      <div class="grid grid--2-1 mt">
        <div class="card">
          <div class="card__head"><div><h3>Class-wise Attendance</h3><p>This month, by class</p></div>
            <div class="chart-legend"><span><i style="background:#6366f1"></i>Present</span><span><i style="background:#f59e0b"></i>Late</span></div></div>
          <div class="card__body"><div class="chart" id="barChart"></div></div>
        </div>
        <div class="card">
          <div class="card__head"><div><h3>Upcoming Events</h3><p>Next 30 days</p></div><a class="link-btn" href="#reports">View all</a></div>
          <div class="card__body"><ul class="list">
            ${[["12", "Dec", "Parent-Teacher Meeting", "09:00 AM · Main Hall"], ["16", "Dec", "Science Exhibition", "10:30 AM · Lab Block"], ["20", "Dec", "Mid-Term Exams Begin", "All classes"], ["25", "Dec", "Quaid Day Holiday", "School closed"]]
              .map(([d, m, t, s]) => `<li><div class="event-date"><b>${d}</b><small>${m}</small></div><div class="grow"><p>${t}</p><small>${s}</small></div></li>`).join("")}
          </ul></div>
        </div>
      </div>

      <div class="grid grid--2-1 mt">
        <div class="card">
          <div class="card__head"><div><h3>Top Attendance</h3><p>Most regular students</p></div><a class="link-btn" href="#students">See all students</a></div>
          <div class="table-wrap" style="margin-top:14px"><table>
            <thead><tr><th>Student</th><th>Class</th><th>Attendance</th><th>Status</th></tr></thead>
            <tbody>${top.map((s) => `<tr><td><div class="cell-user">${avatar(s.name)}<div>${esc(s.name)}<small>${s.id}</small></div></div></td><td>${s.cls}</td>
              <td style="min-width:160px"><div style="display:flex;align-items:center;gap:10px"><div class="progress" style="flex:1"><span style="width:${s.attendance}%;background:var(--success)"></span></div><b>${s.attendance}%</b></div></td>
              <td>${statusBadge(s.status)}</td></tr>`).join("")}</tbody>
          </table></div>
        </div>
        <div class="card">
          <div class="card__head"><div><h3>Recent Activity</h3><p>Latest updates</p></div></div>
          <div class="card__body"><ul class="list">
            ${[["check-circle", "success", "Grade 8-A attendance submitted", "10 min ago"], ["wallet", "warning", "Fee received from Ali Khan", "45 min ago"], ["user", "primary", "New student admitted to Grade 6-B", "2 hours ago"], ["award", "info", "Math test results published", "Yesterday"]]
              .map(([ic, t, p, s]) => `<li><div class="dot-icon tone-${t}">${icon(ic)}</div><div class="grow"><p>${p}</p><small>${s}</small></div></li>`).join("")}
          </ul></div>
        </div>
      </div>`;

    const ranges = {
      week: { labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], s: [92, 88, 94, 90, 86, 91], t: [97, 95, 98, 96, 94, 99] },
      month: { labels: ["W1", "W2", "W3", "W4"], s: [89, 91, 87, 93], t: [96, 97, 95, 98] },
      year: { labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], s: [85, 88, 90, 87, 82, 70, 65, 80, 91, 92, 90, 89], t: [95, 96, 97, 96, 93, 88, 85, 94, 98, 97, 96, 97] },
    };
    const drawLine = (r) => lineChart($("#lineChart"), ranges[r].labels, [
      { name: "Students", color: "#6366f1", data: ranges[r].s, fill: true },
      { name: "Teachers", color: "#10b981", data: ranges[r].t, dash: true },
    ]);
    let range = "week";
    $("#rangeSeg").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      $$("#rangeSeg button").forEach((x) => x.classList.toggle("active", x === b));
      range = b.dataset.r; drawLine(range);
    });

    seed = 5;
    const draw = () => {
      drawLine(range);
      barChart($("#barChart"), CLASSES.map((c) => c.replace("Grade ", "")), [
        { name: "Present", color: "#6366f1", data: CLASSES.map((_, i) => 82 + ((i * 7) % 15)) },
        { name: "Late", color: "#f59e0b", data: CLASSES.map((_, i) => 3 + ((i * 3) % 7)) },
      ]);
      donut($("#donutChart"), [
        { label: "Present", value: st.P, color: "#10b981" },
        { label: "Absent", value: st.A, color: "#ef4444" },
        { label: "Late", value: st.L, color: "#f59e0b" },
      ], pct + "%", "present");
    };
    draw();
    return draw; // redraw on resize
  }

  const statusBadge = (s) => {
    const map = { Active: "success", Inactive: "danger", Paid: "success", Partial: "warning", Unpaid: "danger", Pass: "success", Fail: "danger" };
    return `<span class="badge tone-${map[s] || "info"}">${s}</span>`;
  };

  /* ---------- STUDENTS ---------- */
  const stuView = { q: "", cls: "", status: "", page: 1, per: 10 };
  function renderStudents(root) {
    root.innerHTML = pageHead("Students", "Students", "Manage admissions, profiles and records.",
      `<button class="btn btn--ghost" id="exportCsv">${icon("download")}Export CSV</button><button class="btn btn--primary" id="addStu">${icon("plus")}Add Student</button>`) +
      `<div class="card">
        <div class="table-toolbar">
          <div class="input-icon">${icon("search")}<input class="input" id="stuQ" placeholder="Search by name, ID or guardian…" value="${esc(stuView.q)}"/></div>
          <div class="filters">
            <select class="select" id="stuCls"><option value="">All classes</option>${CLASSES.map((c) => `<option ${c === stuView.cls ? "selected" : ""}>${c}</option>`).join("")}</select>
            <select class="select" id="stuStatus"><option value="">All status</option><option ${stuView.status === "Active" ? "selected" : ""}>Active</option><option ${stuView.status === "Inactive" ? "selected" : ""}>Inactive</option></select>
          </div>
        </div>
        <div class="table-wrap"><table>
          <thead><tr><th>Student</th><th>Class</th><th>Roll #</th><th>Guardian</th><th>Phone</th><th>Attendance</th><th>Status</th><th></th></tr></thead>
          <tbody id="stuBody"></tbody></table></div>
        <div class="table-foot"><span id="stuInfo"></span><div class="pager" id="stuPager"></div></div>
      </div>`;

    const filtered = () => {
      const q = stuView.q.toLowerCase();
      return state.students.filter((s) =>
        (!q || s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q) || s.guardian.toLowerCase().includes(q)) &&
        (!stuView.cls || s.cls === stuView.cls) && (!stuView.status || s.status === stuView.status));
    };

    const draw = () => {
      const list = filtered();
      const pages = Math.max(1, Math.ceil(list.length / stuView.per));
      stuView.page = Math.min(stuView.page, pages);
      const start = (stuView.page - 1) * stuView.per;
      const rows = list.slice(start, start + stuView.per);
      $("#stuBody").innerHTML = rows.length ? rows.map((s) => `
        <tr><td><div class="cell-user">${avatar(s.name)}<div>${esc(s.name)}<small>${s.id} · ${s.gender}</small></div></div></td>
        <td>${s.cls}</td><td>${s.roll}</td><td>${esc(s.guardian)}</td><td>${esc(s.phone)}</td>
        <td><b style="color:${s.attendance >= 85 ? "var(--success)" : s.attendance >= 75 ? "var(--warning)" : "var(--danger)"}">${s.attendance}%</b></td>
        <td>${statusBadge(s.status)}</td>
        <td><div class="row-actions">
          <button class="icon-btn" data-act="view" data-id="${s.id}" aria-label="View">${icon("eye")}</button>
          <button class="icon-btn" data-act="edit" data-id="${s.id}" aria-label="Edit">${icon("edit")}</button>
          <button class="icon-btn" data-act="del" data-id="${s.id}" aria-label="Delete" style="color:var(--danger)">${icon("trash")}</button>
        </div></td></tr>`).join("")
        : `<tr><td colspan="8"><div class="empty">${icon("inbox")}No students match your filters.</div></td></tr>`;
      $("#stuInfo").textContent = list.length ? `Showing ${start + 1}–${start + rows.length} of ${list.length} students` : "0 students";
      let pg = `<button ${stuView.page === 1 ? "disabled" : ""} data-p="${stuView.page - 1}">${icon("chevron-left")}</button>`;
      for (let i = 1; i <= pages; i++) {
        if (pages > 7 && Math.abs(i - stuView.page) > 1 && i !== 1 && i !== pages) { if (!pg.endsWith("…</button>")) pg += `<button disabled>…</button>`; continue; }
        pg += `<button class="${i === stuView.page ? "active" : ""}" data-p="${i}">${i}</button>`;
      }
      pg += `<button ${stuView.page === pages ? "disabled" : ""} data-p="${stuView.page + 1}">${icon("chevron-right")}</button>`;
      $("#stuPager").innerHTML = pg;
      $$("#stuPager svg").forEach((s) => { s.style.width = "14px"; s.style.margin = "auto"; });
    };

    $("#stuQ").addEventListener("input", (e) => { stuView.q = e.target.value; stuView.page = 1; draw(); });
    $("#stuCls").addEventListener("change", (e) => { stuView.cls = e.target.value; stuView.page = 1; draw(); });
    $("#stuStatus").addEventListener("change", (e) => { stuView.status = e.target.value; stuView.page = 1; draw(); });
    $("#stuPager").addEventListener("click", (e) => { const b = e.target.closest("button[data-p]"); if (b && !b.disabled) { stuView.page = +b.dataset.p; draw(); } });
    $("#addStu").addEventListener("click", () => studentForm(null, draw));
    $("#exportCsv").addEventListener("click", () => {
      const head = ["ID", "Name", "Gender", "Class", "Roll", "Guardian", "Phone", "Attendance", "Status"];
      const rows = filtered().map((s) => [s.id, s.name, s.gender, s.cls, s.roll, s.guardian, s.phone, s.attendance + "%", s.status]);
      const csv = [head, ...rows].map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
      a.download = `sams-students-${todayISO()}.csv`;
      a.click();
      toast("Student list exported");
    });
    $("#stuBody").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-act]"); if (!b) return;
      const s = state.students.find((x) => x.id === b.dataset.id);
      if (b.dataset.act === "edit") studentForm(s, draw);
      if (b.dataset.act === "view") viewStudent(s);
      if (b.dataset.act === "del") confirmDialog(`Delete ${s.name} (${s.id})? This cannot be undone.`, () => {
        state.students = state.students.filter((x) => x.id !== s.id);
        saveStudents(); draw(); toast(`${s.name} removed`, "info");
      });
    });
    draw();
  }

  function viewStudent(s) {
    const fee = state.fees.find((f) => f.id === s.id);
    openModal("Student Profile", `
      <div style="display:flex;gap:16px;align-items:center;margin-bottom:20px">${avatar(s.name, true)}
        <div><h3 style="font-size:18px">${esc(s.name)}</h3><p style="color:var(--muted)">${s.id} · ${s.cls} · Roll ${s.roll}</p><div style="margin-top:6px">${statusBadge(s.status)}</div></div></div>
      <div class="form-grid">
        <div class="field"><label>Guardian</label><div>${esc(s.guardian)}</div></div>
        <div class="field"><label>Phone</label><div>${esc(s.phone)}</div></div>
        <div class="field"><label>Gender</label><div>${s.gender}</div></div>
        <div class="field"><label>Fee status</label><div>${fee ? statusBadge(fee.paid >= fee.total ? "Paid" : fee.paid ? "Partial" : "Unpaid") : "—"}</div></div>
        <div class="field field--full"><label>Attendance (${s.attendance}%)</label><div class="progress"><span style="width:${s.attendance}%;background:var(--success)"></span></div></div>
      </div>
      <div class="form-actions"><button class="btn btn--ghost" data-close>Close</button></div>`);
  }  function studentForm(s, done) {
    const edit = !!s;
    s = s || { name: "", gender: "Male", cls: CLASSES[0], roll: "", guardian: "", phone: "", status: "Active" };
    openModal(edit ? "Edit Student" : "Add New Student", `
      <form id="stuForm" novalidate>
        <div class="form-grid">
          <div class="field field--full"><label>Full name *</label><input class="input" name="name" value="${esc(s.name)}" required placeholder="e.g. Ayesha Khan"/></div>
          <div class="field"><label>Class *</label><select class="select" name="cls">${CLASSES.map((c) => `<option ${c === s.cls ? "selected" : ""}>${c}</option>`).join("")}</select></div>
          <div class="field"><label>Roll number *</label><input class="input" type="number" min="1" name="roll" value="${esc(s.roll)}" required/></div>
          <div class="field"><label>Gender</label><select class="select" name="gender"><option ${s.gender === "Male" ? "selected" : ""}>Male</option><option ${s.gender === "Female" ? "selected" : ""}>Female</option></select></div>
          <div class="field"><label>Status</label><select class="select" name="status"><option ${s.status === "Active" ? "selected" : ""}>Active</option><option ${s.status === "Inactive" ? "selected" : ""}>Inactive</option></select></div>
          <div class="field"><label>Guardian name *</label><input class="input" name="guardian" value="${esc(s.guardian)}" required/></div>
          <div class="field"><label>Phone *</label><input class="input" name="phone" value="${esc(s.phone)}" required placeholder="03xx-xxxxxxx"/></div>
        </div>
        <p class="error-text" id="formErr"></p>
        <div class="form-actions"><button type="button" class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary">${icon("save")}${edit ? "Save changes" : "Add student"}</button></div>
      </form>`, (body) => {
      $("#stuForm", body).addEventListener("submit", (e) => {
        e.preventDefault();
        const f = Object.fromEntries(new FormData(e.target));
        const missing = ["name", "roll", "guardian", "phone"].filter((k) => !String(f[k]).trim());
        $$(".input", body).forEach((i) => (i.style.borderColor = missing.includes(i.name) ? "var(--danger)" : ""));
        if (missing.length) { $("#formErr").textContent = "Please fill in all required fields."; return; }
        if (edit) Object.assign(s, f, { roll: +f.roll });
        else {
          const max = state.students.reduce((m, x) => Math.max(m, +x.id.split("-")[1]), 1000);
          state.students.unshift({ ...f, roll: +f.roll, id: "STU-" + (max + 1), attendance: 100 });
          state.fees.push({ id: "STU-" + (max + 1), total: 12000, paid: 0, due: "2026-12-28" });
          store.set("fees", state.fees);
        }
        saveStudents(); closeModal(); done();
        toast(edit ? "Student updated" : `${f.name} added successfully`);
      });
    });
  }

  /* ---------- ATTENDANCE ---------- */
  const attView = { cls: CLASSES[0], date: todayISO() };
  function renderAttendance(root) {
    root.innerHTML = pageHead("Attendance", "Mark Attendance", "Record daily attendance for each class.",
      `<button class="btn btn--ghost" id="allP">${icon("check")}Mark all present</button><button class="btn btn--primary" id="saveAtt">${icon("save")}Save Attendance</button>`) +
      `<div class="card">
        <div class="table-toolbar">
          <div class="filters">
            <select class="select" id="attCls">${CLASSES.map((c) => `<option ${c === attView.cls ? "selected" : ""}>${c}</option>`).join("")}</select>
            <input type="date" class="input" id="attDate" value="${attView.date}" max="${todayISO()}"/>
          </div>
          <span id="attSaved" class="badge"></span>
        </div>
        <div class="att-summary" id="attSum"></div>
        <div class="table-wrap"><table>
          <thead><tr><th>Roll</th><th>Student</th><th>Overall</th><th>Mark</th></tr></thead>
          <tbody id="attBody"></tbody></table></div>
      </div>`;

    let marks = {};
    const roster = () => state.students.filter((s) => s.cls === attView.cls && s.status === "Active").sort((a, b) => a.roll - b.roll);

    const load = () => {
      const saved = state.attendance[attKey(attView.date, attView.cls)];
      marks = saved ? { ...saved } : {};
      const sb = $("#attSaved");
      sb.className = "badge " + (saved ? "tone-success" : "tone-warning");
      sb.textContent = saved ? "Saved" : "Not saved yet";
      draw();
    };
    const summary = () => {
      const r = roster(), v = r.map((s) => marks[s.id]);
      const c = (k) => v.filter((x) => x === k).length;
      $("#attSum").innerHTML = `
        <div class="tone-primary"><b>${r.length}</b><small>Total</small></div>
        <div class="tone-success"><b>${c("P")}</b><small>Present</small></div>
        <div class="tone-danger"><b>${c("A")}</b><small>Absent</small></div>
        <div class="tone-warning"><b>${c("L")}</b><small>Late</small></div>`;
    };
    const draw = () => {
      const r = roster();
      $("#attBody").innerHTML = r.length ? r.map((s) => `
        <tr><td><b>${s.roll}</b></td>
        <td><div class="cell-user">${avatar(s.name)}<div>${esc(s.name)}<small>${s.id}</small></div></div></td>
        <td>${s.attendance}%</td>
        <td><div class="att-toggle" data-id="${s.id}">
          ${["P", "A", "L"].map((k) => `<button data-s="${k}" class="${marks[s.id] === k ? "on" : ""}" aria-pressed="${marks[s.id] === k}">${{ P: "Present", A: "Absent", L: "Late" }[k]}</button>`).join("")}
        </div></td></tr>`).join("")
        : `<tr><td colspan="4"><div class="empty">${icon("inbox")}No active students in this class.</div></td></tr>`;
      summary();
    };

    $("#attBody").addEventListener("click", (e) => {
      const b = e.target.closest(".att-toggle button"); if (!b) return;
      const id = b.parentElement.dataset.id;
      marks[id] = b.dataset.s;
      $$("button", b.parentElement).forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
      summary();
    });
    $("#attCls").addEventListener("change", (e) => { attView.cls = e.target.value; load(); });
    $("#attDate").addEventListener("change", (e) => { attView.date = e.target.value || todayISO(); load(); });
    $("#allP").addEventListener("click", () => { roster().forEach((s) => (marks[s.id] = "P")); draw(); });
    $("#saveAtt").addEventListener("click", () => {
      const r = roster(), unmarked = r.filter((s) => !marks[s.id]).length;
      if (!r.length) return;
      if (unmarked) { toast(`${unmarked} student(s) still unmarked`, "error"); return; }
      state.attendance[attKey(attView.date, attView.cls)] = { ...marks };
      store.set("attendance", state.attendance);
      $("#attBadge").style.display = "none";
      toast(`Attendance saved for ${attView.cls}`);
      load();
    });
    load();
  }

  /* ---------- TEACHERS ---------- */
  function renderTeachers(root) {
    root.innerHTML = pageHead("Teachers", "Teaching Staff", `${state.teachers.length} teachers across ${SUBJECTS.length} subjects.`,
      `<button class="btn btn--primary" id="addT">${icon("plus")}Add Teacher</button>`) +
      `<div class="grid grid--auto">${state.teachers.map((t) => `
        <div class="card person-card">
          ${avatar(t.name.replace(/^(Mr\.|Ms\.)\s/, ""), true)}
          <h4>${esc(t.name)}</h4>
          <span class="badge badge--plain tone-primary">${t.subject}</span>
          <div class="meta" style="display:flex;align-items:center;gap:6px;margin-top:6px">${icon("mail").replace('width="20" height="20"', 'width="14" height="14"')}${t.email}</div>
          <div class="stats"><div><b>${t.classes}</b><small>Classes</small></div><div><b>${t.exp}y</b><small>Experience</small></div><div><b>★ ${t.rating}</b><small>Rating</small></div></div>
        </div>`).join("")}</div>`;
    $("#addT").addEventListener("click", () => toast("Teacher onboarding form coming soon", "info"));
  }

  /* ---------- CLASSES ---------- */
  function renderClasses(root) {
    root.innerHTML = pageHead("Classes", "Classes & Sections", "Overview of each class section.",
      `<button class="btn btn--primary" id="addCls">${icon("plus")}Add New Class</button>`) +
      `<div class="grid grid--auto" id="clsGrid"></div>`;

    const draw = () => {
      $("#clsGrid").innerHTML = state.classes.length ? state.classes.map((c, i) => {
        const studs = state.students.filter((s) => s.cls === c.name);
        const avg = studs.length ? Math.round(studs.reduce((a, s) => a + s.attendance, 0) / studs.length) : 0;
        const t = state.teachers.find((x) => x.id === c.teacher);
        return `<div class="card class-card">
          <div class="class-card__top"><div class="dot-icon tone-${["primary", "success", "info", "warning"][i % 4]}">${icon("book")}</div><span class="badge badge--plain tone-info">Room ${esc(c.room || "—")}</span></div>
          <h4>${esc(c.name)}</h4>
          <div class="row"><span>Class teacher</span><b>${t ? esc(t.name) : "Not assigned"}</b></div>
          <div class="row"><span>Students</span><b>${studs.length}</b></div>
          <div class="row"><span>Avg. attendance</span><b>${avg}%</b></div>
          <div class="progress"><span style="width:${avg}%"></span></div>
          <div class="class-card__foot">
            <a href="#attendance" class="btn btn--ghost btn--sm" data-cls="${esc(c.name)}">${icon("calendar-check")}Take attendance</a>
            <div class="row-actions">
              <button class="icon-btn" data-act="edit" data-i="${i}" aria-label="Edit class" title="Edit class">${icon("edit")}</button>
              <button class="icon-btn" data-act="del" data-i="${i}" aria-label="Delete class" title="Delete class" style="color:var(--danger)">${icon("trash")}</button>
            </div>
          </div>
        </div>`;
      }).join("") : `<div class="card"><div class="empty">${icon("inbox")}No classes yet. Click “Add New Class” to create one.</div></div>`;
    };

    $("#addCls").addEventListener("click", () => classForm(null, draw));
    root.addEventListener("click", (e) => {
      const a = e.target.closest("[data-cls]");
      if (a) { attView.cls = a.dataset.cls; return; }
      const b = e.target.closest("#clsGrid button[data-act]"); if (!b) return;
      const c = state.classes[+b.dataset.i];
      if (b.dataset.act === "edit") classForm(c, draw);
      if (b.dataset.act === "del") {
        const n = state.students.filter((s) => s.cls === c.name).length;
        confirmDialog(`Delete ${c.name}?${n ? ` Its ${n} student(s) and their fee records will also be removed.` : ""} This cannot be undone.`, () => {
          const gone = new Set(state.students.filter((s) => s.cls === c.name).map((s) => s.id));
          state.students = state.students.filter((s) => !gone.has(s.id));
          state.fees = state.fees.filter((f) => !gone.has(f.id));
          state.issuedFees = state.issuedFees.filter((f) => !gone.has(f.studentId));
          gone.forEach((id) => delete state.vouchersSent[id]);
          Object.keys(state.attendance).forEach((k) => { if (k.endsWith("|" + c.name)) delete state.attendance[k]; });
          state.classes = state.classes.filter((x) => x !== c);
          saveClasses(); saveStudents(); store.set("fees", state.fees); store.set("attendance", state.attendance);
          store.set("issuedFees", state.issuedFees); store.set("vouchersSent", state.vouchersSent);
          if (attView.cls === c.name) attView.cls = CLASSES[0] || "";
          if (stuView.cls === c.name) stuView.cls = "";
          if (vchView.cls === c.name) vchView.cls = "";
          draw(); toast(`${c.name} deleted`, "info");
        });
      }
    });
    draw();
  }

  function classForm(c, done) {
    const edit = !!c;
    c = c || { name: "", room: "", teacher: state.teachers[0]?.id || "" };
    openModal(edit ? "Edit Class" : "Add New Class", `
      <form id="clsForm" novalidate>
        <div class="form-grid">
          <div class="field field--full"><label>Class name *</label><input class="input" name="name" value="${esc(c.name)}" required placeholder="e.g. Grade 8-B"/></div>
          <div class="field"><label>Room *</label><input class="input" name="room" value="${esc(c.room)}" required placeholder="e.g. 108"/></div>
          <div class="field"><label>Class teacher</label><select class="select" name="teacher"><option value="">Not assigned</option>${state.teachers.map((t) => `<option value="${t.id}" ${t.id === c.teacher ? "selected" : ""}>${esc(t.name)} · ${t.subject}</option>`).join("")}</select></div>
        </div>
        <p class="error-text" id="formErr"></p>
        <div class="form-actions"><button type="button" class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary">${icon("save")}${edit ? "Save changes" : "Add class"}</button></div>
      </form>`, (body) => {
      $("#clsForm", body).addEventListener("submit", (e) => {
        e.preventDefault();
        const f = Object.fromEntries(new FormData(e.target));
        f.name = f.name.trim(); f.room = f.room.trim();
        const missing = ["name", "room"].filter((k) => !f[k]);
        $$(".input", body).forEach((i) => (i.style.borderColor = missing.includes(i.name) ? "var(--danger)" : ""));
        if (missing.length) { $("#formErr").textContent = "Please fill in all required fields."; return; }
        if (state.classes.some((x) => x !== c && x.name.toLowerCase() === f.name.toLowerCase())) {
          $("#formErr").textContent = "A class with this name already exists."; return;
        }
        if (edit) {
          const old = c.name;
          if (old !== f.name) {
            // carry the rename through to students, attendance records and filters
            state.students.forEach((s) => { if (s.cls === old) s.cls = f.name; });
            Object.keys(state.attendance).forEach((k) => {
              if (k.endsWith("|" + old)) { state.attendance[k.slice(0, -old.length) + f.name] = state.attendance[k]; delete state.attendance[k]; }
            });
            saveStudents(); store.set("attendance", state.attendance);
            if (attView.cls === old) attView.cls = f.name;
            if (stuView.cls === old) stuView.cls = f.name;
            if (vchView.cls === old) vchView.cls = f.name;
          }
          Object.assign(c, f);
        } else state.classes.push(f);
        saveClasses(); closeModal(); done();
        toast(edit ? "Class updated" : `${f.name} added successfully`);
      });
    });
  }

  /* ---------- FEES ---------- */
  function feeEditForm(fee) {
    const student = state.students.find((s) => s.id === fee.id);
    if (!student) return;
    openModal("Edit Student Fees", `
      <form id="feeEditForm" novalidate>
        <div class="form-grid">
          <div class="field field--full"><label>Student</label><input class="input" value="${esc(student.name)} (${student.id})" disabled /></div>
          <div class="field"><label>Total fee (Rs) *</label><input class="input" type="number" name="total" min="0" step="1" value="${fee.total}" required /></div>
          <div class="field"><label>Amount paid (Rs)</label><input class="input" type="number" name="paid" min="0" step="1" value="${fee.paid}" required /></div>
          <div class="field"><label>Due date *</label><input class="input" type="date" name="due" value="${esc(fee.due)}" required /></div>
          <div class="field"><label>Fee description</label><input class="input" name="description" value="${esc(fee.description || "Term 1 Fee")}" placeholder="e.g. Monthly tuition fee" /></div>
        </div>
        <p class="error-text" id="feeEditError"></p>
        <div class="form-actions">
          <button type="button" class="btn btn--ghost" data-close>Cancel</button>
          <button class="btn btn--primary">${icon("save")}Save changes</button>
        </div>
      </form>`, (body) => {
      $("#feeEditForm", body).addEventListener("submit", (e) => {
        e.preventDefault();
        const form = Object.fromEntries(new FormData(e.target));
        const totalAmount = Number(form.total);
        const paidAmount = Number(form.paid);
        if (!Number.isFinite(totalAmount) || totalAmount < 0 ||
            !Number.isFinite(paidAmount) || paidAmount < 0 ||
            paidAmount > totalAmount || !form.due) {
          $("#feeEditError", body).textContent = "Enter valid amounts. Paid amount cannot exceed total fee.";
          return;
        }
        fee.total = totalAmount;
        fee.paid = paidAmount;
        fee.due = form.due;
        fee.description = form.description.trim();
        store.set("fees", state.fees);
        closeModal();
        renderFees($("#content"));
        toast("Student fee details updated");
      });
    });
  }

  function issueFeeForm() {
    const activeStudents = state.students.filter((s) => s.status === "Active");
    openModal("Issue Fees to Student", `
      <form id="issueFeeForm" novalidate>
        <div class="form-grid">
          <div class="field field--full"><label>Student *</label>
            <select class="select" name="studentId" required>
              <option value="">Select a student</option>
              ${activeStudents.map((s) => `<option value="${s.id}">${esc(s.name)} — ${s.cls} (${s.id})</option>`).join("")}
            </select>
          </div>
          <div class="field"><label>Fee category *</label>
            <select class="select" name="type" required>
              <option value="Tuition Fee">Tuition Fee</option><option value="Admission Fee">Admission Fee</option>
              <option value="Exam Fee">Exam Fee</option><option value="Transport Fee">Transport Fee</option>
              <option value="Books & Supplies">Books & Supplies</option><option value="Other">Other</option>
            </select>
          </div>
          <div class="field"><label>Amount (Rs) *</label><input class="input" type="number" name="amount" min="1" step="1" required placeholder="e.g. 5000" /></div>
          <div class="field"><label>Issue date *</label><input class="input" type="date" name="issued" value="${todayISO()}" required /></div>
          <div class="field"><label>Due date *</label><input class="input" type="date" name="due" required /></div>
          <div class="field field--full"><label>Description</label><textarea class="input" name="description" rows="3" placeholder="Optional fee details"></textarea></div>
        </div>
        <p class="error-text" id="issueFeeError"></p>
        <div class="form-actions">
          <button type="button" class="btn btn--ghost" data-close>Cancel</button>
          <button class="btn btn--primary">${icon("plus")}Issue fee</button>
        </div>
      </form>`, (body) => {
      $("#issueFeeForm", body).addEventListener("submit", (e) => {
        e.preventDefault();
        const form = Object.fromEntries(new FormData(e.target));
        const amount = Number(form.amount);
        if (!form.studentId || !form.issued || !form.due || !Number.isFinite(amount) || amount <= 0) {
          $("#issueFeeError", body).textContent = "Please complete all required fields and enter an amount above zero.";
          return;
        }
        if (form.due < form.issued) {
          $("#issueFeeError", body).textContent = "Due date cannot be earlier than the issue date.";
          return;
        }
        state.issuedFees.unshift({
          id: "FEE-" + Date.now(),
          studentId: form.studentId,
          type: form.type,
          amount,
          issued: form.issued,
          due: form.due,
          description: form.description.trim()
        });
        store.set("issuedFees", state.issuedFees);
        closeModal();
        renderIssueFees($("#content"));
        toast("Fee issued successfully");
      });
    });
  }  function renderIssueFees(root) {
    const studentById = Object.fromEntries(state.students.map((s) => [s.id, s]));
    const records = state.issuedFees.filter((f) => studentById[f.studentId]);
    root.innerHTML = pageHead("Issue Fees", "Issue Fees", "Create and manage additional fee notices for students.",
      `<button class="btn btn--primary" id="newIssueFee">${icon("plus")}Issue New Fee</button>`) +
      `<div class="grid grid--3">
        ${statCard("Fees Issued", fmt(records.length), "file-plus", "primary", "Current", true, "fee records")}
        ${statCard("Total Amount", money(records.reduce((sum, f) => sum + f.amount, 0)), "wallet", "info", "Issued", true, "all fee notices")}
        ${statCard("Students", fmt(new Set(records.map((f) => f.studentId)).size), "users", "success", "Unique", true, "with issued fees")}
      </div>
      <div class="card mt">
        <div class="table-toolbar"><div><b>Issued fee records</b><p style="color:var(--muted);font-size:12px">Edit or delete an issued fee notice.</p></div>
          <input class="input" id="issuedFeeSearch" placeholder="Search student or fee type…" aria-label="Search issued fees" />
        </div>
        <div class="table-wrap"><table>
          <thead><tr><th>Student</th><th>Class</th><th>Fee type</th><th>Amount</th><th>Issue date</th><th>Due date</th><th>Description</th><th>Actions</th></tr></thead>
          <tbody id="issuedFeeBody"></tbody>
        </table></div>
        <div class="table-foot"><span id="issuedFeeCount"></span></div>
      </div>`;

    const draw = () => {
      const q = ($("#issuedFeeSearch")?.value || "").trim().toLowerCase();
      const filtered = records.filter((f) => {
        const s = studentById[f.studentId];
        return s && (!q || s.name.toLowerCase().includes(q) || f.type.toLowerCase().includes(q) || f.studentId.toLowerCase().includes(q));
      });
      $("#issuedFeeBody").innerHTML = filtered.length ? filtered.map((f) => {
        const s = studentById[f.studentId];
        return `<tr>
          <td><div class="cell-user">${avatar(s.name)}<div>${esc(s.name)}<small>${s.id}</small></div></div></td>
          <td>${esc(s.cls)}</td><td>${esc(f.type)}</td><td><b>${money(f.amount)}</b></td>
          <td>${esc(f.issued)}</td><td>${esc(f.due)}</td><td>${esc(f.description || "—")}</td>
          <td><div class="row-actions">
            <button class="icon-btn" data-issued-edit="${f.id}" aria-label="Edit fee" title="Edit">${icon("edit")}</button>
            <button class="icon-btn" data-issued-delete="${f.id}" aria-label="Delete fee" title="Delete" style="color:var(--danger)">${icon("trash")}</button>
          </div></td></tr>`;
      }).join("") : `<tr><td colspan="8"><div class="empty">${icon("inbox")}No issued fees found. Use “Issue New Fee” to create one.</div></td></tr>`;
      $("#issuedFeeCount").textContent = `${filtered.length} fee record(s)`;
    };

    $("#newIssueFee").addEventListener("click", issueFeeForm);
    $("#issuedFeeSearch").addEventListener("input", draw);
    $("#issuedFeeBody").addEventListener("click", (e) => {
      const edit = e.target.closest("[data-issued-edit]");
      const del = e.target.closest("[data-issued-delete]");
      if (edit) {
        const fee = state.issuedFees.find((f) => f.id === edit.dataset.issuedEdit);
        if (fee) issuedFeeEditForm(fee);
      }
      if (del) {
        const fee = state.issuedFees.find((f) => f.id === del.dataset.issuedDelete);
        if (!fee) return;
        confirmDialog("Delete this issued fee record? This cannot be undone.", () => {
          state.issuedFees = state.issuedFees.filter((f) => f.id !== fee.id);
          store.set("issuedFees", state.issuedFees);
          renderIssueFees(root);
          toast("Issued fee deleted", "info");
        });
      }
    });
    draw();
  }

  function issuedFeeEditForm(fee) {
    openModal("Edit Issued Fee", `
      <form id="issuedFeeEditForm" novalidate>
        <div class="form-grid">
          <div class="field field--full"><label>Student</label>
            <select class="select" name="studentId">${state.students.map((s) => `<option value="${s.id}" ${s.id === fee.studentId ? "selected" : ""}>${esc(s.name)} — ${s.cls}</option>`).join("")}</select>
          </div>
          <div class="field"><label>Fee category *</label><select class="select" name="type">
            ${["Tuition Fee","Admission Fee","Exam Fee","Transport Fee","Books & Supplies","Other"].map((t) => `<option ${t === fee.type ? "selected" : ""}>${t}</option>`).join("")}
          </select></div>
          <div class="field"><label>Amount (Rs) *</label><input class="input" type="number" name="amount" min="1" value="${fee.amount}" required /></div>
          <div class="field"><label>Issue date *</label><input class="input" type="date" name="issued" value="${esc(fee.issued)}" required /></div>
          <div class="field"><label>Due date *</label><input class="input" type="date" name="due" value="${esc(fee.due)}" required /></div>
          <div class="field field--full"><label>Description</label><textarea class="input" name="description" rows="3">${esc(fee.description || "")}</textarea></div>
        </div>
        <p class="error-text" id="issuedEditError"></p>
        <div class="form-actions"><button type="button" class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary">${icon("save")}Save changes</button></div>
      </form>`, (body) => {
      $("#issuedFeeEditForm", body).addEventListener("submit", (e) => {
        e.preventDefault();
        const form = Object.fromEntries(new FormData(e.target));
        const amount = Number(form.amount);
        if (!form.studentId || !form.issued || !form.due || !Number.isFinite(amount) || amount <= 0 || form.due < form.issued) {
          $("#issuedEditError", body).textContent = "Check the student, amount and dates. Amount must be above zero and due date cannot be earlier than issue date.";
          return;
        }
        Object.assign(fee, { studentId: form.studentId, type: form.type, amount, issued: form.issued, due: form.due, description: form.description.trim() });
        store.set("issuedFees", state.issuedFees);
        closeModal();
        renderIssueFees($("#content"));
        toast("Issued fee updated");
      });
    });
  }

  function renderFees(root) {
    const total = state.fees.reduce((a, f) => a + f.total, 0);
    const paid = state.fees.reduce((a, f) => a + f.paid, 0);
    const defaulters = state.fees.filter((f) => f.paid === 0).length;
    const byId = Object.fromEntries(state.students.map((s) => [s.id, s]));
    const rows = state.fees.filter((f) => byId[f.id]).sort((a, b) => a.paid - b.paid);
    root.innerHTML = pageHead("Fees", "Fee Management", "Track collections, dues and defaulters.",
      `<button class="btn btn--ghost" onclick="window.print()">${icon("printer")}Print</button><a class="btn btn--primary" href="#issue-fees">${icon("plus")}Issue Fees</a>`) +
      `<div class="grid grid--3">
        ${statCard("Total Billed", money(total), "wallet", "primary", "Term 1", true, "")}
        ${statCard("Collected", money(paid), "check-circle", "success", Math.round((paid / (total || 1)) * 100) + "%", true, "of total")}
        ${statCard("Outstanding", money(total - paid), "alert-circle", "danger", defaulters + "", false, "students unpaid")}
      </div>
      <div class="card mt">
        <div class="card__head"><div><h3>Pending & Recent</h3><p>Sorted by amount outstanding</p></div></div>
        <div class="table-wrap" style="margin-top:14px"><table>
          <thead><tr><th>Student</th><th>Class</th><th>Total</th><th>Paid</th><th>Balance</th><th>Due date</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody id="feeBody">${rows.map((f) => {
            const s = byId[f.id], st = f.paid >= f.total ? "Paid" : f.paid ? "Partial" : "Unpaid";
            return `<tr><td><div class="cell-user">${avatar(s.name)}<div>${esc(s.name)}<small>${s.id}</small></div></div></td><td>${esc(s.cls)}</td>
              <td>${money(f.total)}</td><td>${money(f.paid)}</td><td><b>${money(f.total - f.paid)}</b></td><td>${esc(f.due)}</td><td>${statusBadge(st)}</td>
              <td><div class="fee-actions">
                ${st !== "Paid" ? `<button class="btn btn--ghost btn--sm" data-pay="${f.id}">Collect</button>` : `<span class="badge badge--plain tone-success">Paid</span>`}
                <button class="icon-btn" data-fee-edit="${f.id}" aria-label="Edit fees" title="Edit">${icon("edit")}</button>
                <button class="icon-btn fee-delete" data-fee-delete="${f.id}" aria-label="Delete fee record" title="Delete">${icon("trash")}</button>
              </div></td></tr>`;
          }).join("")}</tbody></table></div>
      </div>`;

    $("#feeBody").addEventListener("click", (e) => {
      const pay = e.target.closest("[data-pay]");
      const edit = e.target.closest("[data-fee-edit]");
      const del = e.target.closest("[data-fee-delete]");
      if (pay) {
        const f = state.fees.find((x) => x.id === pay.dataset.pay);
        if (!f) return;
        const balance = Math.max(0, f.total - f.paid);
        openModal("Collect Fee Payment", `
          <form id="collectFeeForm">
            <p style="margin-bottom:14px;color:var(--text-2)">Outstanding balance: <b>${money(balance)}</b></p>
            <div class="field"><label>Payment amount (Rs) *</label><input class="input" name="amount" type="number" min="1" max="${balance}" value="${balance}" required /></div>
            <div class="form-actions"><button type="button" class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary">${icon("check")}Record payment</button></div>
          </form>`, (body) => {
          $("#collectFeeForm", body).addEventListener("submit", (ev) => {
            ev.preventDefault();
            const amount = Number(new FormData(ev.target).get("amount"));
            if (!Number.isFinite(amount) || amount <= 0 || amount > balance) {
              toast("Enter a valid payment amount", "error"); return;
            }
            f.paid += amount;
            store.set("fees", state.fees);
            closeModal();
            renderFees($("#content"));
            toast(`Payment of ${money(amount)} recorded`);
          });
        });
      }
      if (edit) {
        const fee = state.fees.find((f) => f.id === edit.dataset.feeEdit);
        if (fee) feeEditForm(fee);
      }
      if (del) {
        const fee = state.fees.find((f) => f.id === del.dataset.feeDelete);
        if (!fee) return;
        confirmDialog("Delete this student's fee record? This cannot be undone.", () => {
          state.fees = state.fees.filter((f) => f.id !== fee.id);
          store.set("fees", state.fees);
          renderFees(root);
          toast("Fee record deleted", "info");
        });
      }
    });
  }

  /* ---------- EXAMS ---------- */
  function renderExams(root) {
    seed = 11;
    const res = state.students.slice(0, 20).map((s) => {
      const marks = SUBJECTS.slice(0, 5).map(() => between(38, 99));
      const pct = Math.round(marks.reduce((a, b) => a + b, 0) / 5);
      return { s, marks, pct, grade: pct >= 90 ? "A+" : pct >= 80 ? "A" : pct >= 70 ? "B" : pct >= 60 ? "C" : pct >= 50 ? "D" : "F" };
    }).sort((a, b) => b.pct - a.pct);
    root.innerHTML = pageHead("Exams", "Exams & Results", "Monthly test — November 2026") +
      `<div class="card"><div class="table-wrap"><table>
        <thead><tr><th>#</th><th>Student</th>${SUBJECTS.slice(0, 5).map((s) => `<th>${s.slice(0, 4)}.</th>`).join("")}<th>%</th><th>Grade</th><th>Result</th></tr></thead>
        <tbody>${res.map((r, i) => `<tr><td>${i + 1}</td><td><div class="cell-user">${avatar(r.s.name)}<div>${esc(r.s.name)}<small>${r.s.cls}</small></div></div></td>
          ${r.marks.map((m) => `<td style="color:${m < 40 ? "var(--danger)" : ""}">${m}</td>`).join("")}<td><b>${r.pct}%</b></td>
          <td><span class="badge badge--plain tone-primary">${r.grade}</span></td><td>${statusBadge(r.pct >= 50 ? "Pass" : "Fail")}</td></tr>`).join("")}</tbody>
      </table></div></div>`;
  }

  /* ---------- REPORTS ---------- */
  function renderReports(root) {
    const low = state.students.filter((s) => s.attendance < 80).sort((a, b) => a.attendance - b.attendance);
    const boys = state.students.filter((s) => s.gender === "Male").length;
    root.innerHTML = pageHead("Reports", "Reports & Analytics", "Insights to help you act early.") +
      `<div class="grid grid--1-1">
        <div class="card"><div class="card__head"><div><h3>Gender Distribution</h3><p>All enrolled students</p></div></div><div class="card__body" id="gChart"></div></div>
        <div class="card"><div class="card__head"><div><h3>Students per Class</h3><p>Current enrollment</p></div></div><div class="card__body"><div class="chart" id="cChart" style="height:220px"></div></div></div>
      </div>
      <div class="card mt">
        <div class="card__head"><div><h3>Low Attendance Alert</h3><p>Students below 80% — consider contacting guardians</p></div><span class="badge tone-danger">${low.length} students</span></div>
        <div class="table-wrap" style="margin-top:14px"><table>
          <thead><tr><th>Student</th><th>Class</th><th>Guardian</th><th>Phone</th><th>Attendance</th></tr></thead>
          <tbody>${low.length ? low.map((s) => `<tr><td><div class="cell-user">${avatar(s.name)}<div>${esc(s.name)}<small>${s.id}</small></div></div></td><td>${s.cls}</td><td>${esc(s.guardian)}</td><td>${esc(s.phone)}</td>
            <td style="min-width:160px"><div style="display:flex;align-items:center;gap:10px"><div class="progress" style="flex:1"><span style="width:${s.attendance}%;background:var(--danger)"></span></div><b>${s.attendance}%</b></div></td></tr>`).join("")
            : `<tr><td colspan="5"><div class="empty">${icon("check-circle")}Great — no students below 80%.</div></td></tr>`}</tbody>
        </table></div>
      </div>`;
    const draw = () => {
      donut($("#gChart"), [{ label: "Boys", value: boys, color: "#6366f1" }, { label: "Girls", value: state.students.length - boys, color: "#ec4899" }], fmt(state.students.length), "students");
      const counts = CLASSES.map((c) => state.students.filter((s) => s.cls === c).length);
      barChart($("#cChart"), CLASSES.map((c) => c.replace("Grade ", "")), [{ name: "Students", color: "#8b5cf6", data: counts }], { max: Math.ceil(Math.max(...counts, 4) / 4) * 4 + 4, suffix: "" });
    };
    draw();
    return draw;
  }

  /* ---------- FEE VOUCHERS ----------
     A voucher combines the student's term fee record (state.fees)
     with any extra fees issued on the Issue Fees page (state.issuedFees). */
  const vchView = { q: "", cls: "", status: "pending" };

  const ONES = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
  const TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
  function inWords(n) {
    n = Math.floor(n);
    if (n === 0) return "Zero";
    const w = (x) =>
      x < 20 ? ONES[x]
      : x < 100 ? TENS[Math.floor(x / 10)] + (x % 10 ? " " + ONES[x % 10] : "")
      : x < 1000 ? ONES[Math.floor(x / 100)] + " Hundred" + (x % 100 ? " " + w(x % 100) : "")
      : x < 100000 ? w(Math.floor(x / 1000)) + " Thousand" + (x % 1000 ? " " + w(x % 1000) : "")
      : w(Math.floor(x / 100000)) + " Lakh" + (x % 100000 ? " " + w(x % 100000) : "");
    return w(n);
  }

  const fmtDate = (iso) => new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

  // All the numbers a voucher needs, computed in one place
  function voucherData(s) {
    const f = state.fees.find((x) => x.id === s.id);
    const extras = state.issuedFees.filter((x) => x.studentId === s.id);
    const items = [];
    if (f) items.push([f.description || "Term Fee", f.total]);
    extras.forEach((x) => items.push([x.type, x.amount]));

    const total = items.reduce((a, [, v]) => a + v, 0);
    const paid = f ? f.paid : 0;
    const balance = Math.max(0, total - paid);

    // due = earliest due date among items that are still owed
    const owedDues = [...(f && f.paid < f.total ? [f.due] : []), ...extras.map((x) => x.due)].filter(Boolean).sort();
    const due = owedDues[0] || (f && f.due) || todayISO();
    // issued on the 1st of the due month, or earlier if an extra fee was issued earlier
    const issued = [due.slice(0, 8) + "01", ...extras.map((x) => x.issued)].filter(Boolean).sort()[0];

    return {
      s, items, total, paid, balance,
      late: balance > 0 ? +state.settings.lateFee || 0 : 0,
      month: new Date(due.slice(0, 8) + "01T00:00:00").toLocaleDateString("en-US", { month: "long", year: "numeric" }),
      no: `FV-${due.slice(0, 7).replace("-", "")}-${s.id.split("-")[1]}`,
      issued: fmtDate(issued),
      due: fmtDate(due),
      status: total === 0 ? "No fee" : paid >= total ? "Paid" : paid ? "Partial" : "Unpaid",
    };
  }

  function voucherHTML(v, copy) {
    const st = state.settings;
    return `<div class="voucher">
      ${v.status === "Paid" ? '<div class="voucher__stamp">PAID</div>' : ""}
      <div class="voucher__copy">${copy}</div>
      <div class="voucher__head">
        <div class="voucher__logo">S</div>
        <div><h4>${esc(st.school)}</h4><small>${esc(st.address)} · ${esc(st.schoolPhone)}</small></div>
      </div>
      <div class="voucher__title">FEE VOUCHER — ${v.month.toUpperCase()}</div>
      <table class="voucher__meta">
        <tr><td>Voucher #</td><td><b>${v.no}</b></td></tr>
        <tr><td>Student</td><td><b>${esc(v.s.name)}</b></td></tr>
        <tr><td>Student ID</td><td>${v.s.id}</td></tr>
        <tr><td>Class / Roll</td><td>${esc(v.s.cls)} / ${v.s.roll}</td></tr>
        <tr><td>Guardian</td><td>${esc(v.s.guardian)}</td></tr>
        <tr><td>Issue date</td><td>${v.issued}</td></tr>
        <tr><td>Due date</td><td><b>${v.due}</b></td></tr>
      </table>
      <table class="voucher__fees">
        <thead><tr><th>Description</th><th>Amount (Rs)</th></tr></thead>
        <tbody>
          ${v.items.length ? v.items.map(([l, a]) => `<tr><td>${esc(l)}</td><td>${fmt(a)}</td></tr>`).join("") : `<tr><td colspan="2">No fees issued</td></tr>`}
          <tr class="sub"><td>Total</td><td>${fmt(v.total)}</td></tr>
          ${v.paid ? `<tr><td>Less: Already paid</td><td>(${fmt(v.paid)})</td></tr>` : ""}
          <tr class="grand"><td>Payable by due date</td><td>${fmt(v.balance)}</td></tr>
          ${v.late ? `<tr><td>Payable after due date</td><td>${fmt(v.balance + v.late)}</td></tr>` : ""}
        </tbody>
      </table>
      <p class="voucher__words"><b>In words:</b> Rupees ${inWords(v.balance)} Only</p>
      <div class="voucher__bank"><b>${esc(st.bankName)}</b> · A/C ${esc(st.bankAccount)}</div>
      <div class="voucher__sign"><span>Depositor</span><span>Bank Officer</span></div>
    </div>`;
  }

  // Pakistani mobile "03xx-xxxxxxx" -> "923xxxxxxxxx" for wa.me
  function waNumber(phone) {
    let d = String(phone || "").replace(/\D/g, "");
    if (d.startsWith("0092")) d = d.slice(2);
    else if (d.startsWith("0")) d = "92" + d.slice(1);
    return /^923\d{9}$/.test(d) ? d : null;
  }

  function waMessage(v) {
    const st = state.settings;
    return [
      `*${st.school}*`,
      `Fee Voucher — ${v.month}`,
      ``,
      `Assalam-o-Alaikum ${v.s.guardian},`,
      `Fee voucher for *${v.s.name}* (${v.s.cls}, Roll ${v.s.roll}):`,
      ``,
      `Voucher #: ${v.no}`,
      ...v.items.map(([l, a]) => `${l}: Rs ${fmt(a)}`),
      `Total: Rs ${fmt(v.total)}`,
      ...(v.paid ? [`Already paid: Rs ${fmt(v.paid)}`] : []),
      ...(v.status === "Paid"
        ? [`✅ *Fee fully paid — thank you!*`]
        : [`*Payable: Rs ${fmt(v.balance)}*`, `Due date: ${v.due}`, ...(v.late ? [`After due date: Rs ${fmt(v.balance + v.late)}`] : [])]),
      ``,
      `Bank: ${st.bankName}, A/C ${st.bankAccount}`,
      `For queries call ${st.schoolPhone}. JazakAllah.`,
    ].join("\n");
  }

  function sendWhatsApp(s) {
    const num = waNumber(s.phone);
    if (!num) { toast(`${s.name}: phone number "${s.phone}" is not a valid mobile number`, "error"); return false; }
    window.open(`https://wa.me/${num}?text=${encodeURIComponent(waMessage(voucherData(s)))}`, "_blank", "noopener");
    state.vouchersSent[s.id] = new Date().toISOString();
    store.set("vouchersSent", state.vouchersSent);
    return true;
  }

  function printVouchers(students) {
    if (!students.length) { toast("No vouchers to print", "error"); return; }
    const area = $("#printArea");
    area.innerHTML = students.map((s) => {
      const v = voucherData(s);
      return `<div class="voucher-sheet">${["Bank Copy", "School Copy", "Student Copy"].map((c) => voucherHTML(v, c)).join("")}</div>`;
    }).join("");
    const page = document.createElement("style");
    page.textContent = "@page { size: A4 landscape; margin: 8mm; }";
    document.head.appendChild(page);
    document.body.classList.add("print-vouchers");
    const cleanup = () => {
      document.body.classList.remove("print-vouchers");
      page.remove(); area.innerHTML = "";
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup);
    window.print();
  }

  function viewVoucher(s, onChange) {
    const v = voucherData(s);
    openModal(`Fee Voucher — ${s.name}`, `
      <div class="voucher-preview">${voucherHTML(v, "Student Copy")}</div>
      <div class="form-actions">
        <button class="btn btn--ghost" data-close>Close</button>
        <button class="btn btn--ghost" id="vPrint">${icon("printer")}Print</button>
        <button class="btn btn--whatsapp" id="vWa">${icon("whatsapp")}Send on WhatsApp</button>
      </div>`, (b) => {
      $(".modal__dialog").classList.add("modal__dialog--wide");
      $("#vPrint", b).addEventListener("click", () => printVouchers([s]));
      $("#vWa", b).addEventListener("click", () => { if (sendWhatsApp(s)) { toast(`WhatsApp opened for ${s.guardian}`); onChange && onChange(); } });
    });
  }

  // Browsers block many pop-ups at once, so bulk sending goes one click per guardian
  function bulkWhatsApp(list, onChange) {
    let i = 0, sent = 0;
    const step = () => {
      if (i >= list.length) {
        $("#modalBody").innerHTML = `<div class="empty" style="padding:24px">${icon("check-circle")}<p style="color:var(--text);font-weight:600">Done</p><p>${sent} of ${list.length} vouchers sent.</p></div>
          <div class="form-actions"><button class="btn btn--primary" data-close>Close</button></div>`;
        onChange && onChange();
        return;
      }
      const s = list[i], v = voucherData(s), ok = !!waNumber(s.phone);
      $("#modalBody").innerHTML = `
        <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--muted);margin-bottom:8px"><span>Voucher ${i + 1} of ${list.length}</span><span>${sent} sent</span></div>
        <div class="progress" style="margin-bottom:20px"><span style="width:${(i / list.length) * 100}%;background:#25d366"></span></div>
        <div class="cell-user" style="margin-bottom:14px">${avatar(s.name, true)}<div><b style="font-size:16px">${esc(s.name)}</b><small>${esc(s.cls)} · Guardian: ${esc(s.guardian)}</small><small>${esc(s.phone)} ${ok ? "" : '<span style="color:var(--danger)">— invalid number</span>'}</small></div></div>
        <div class="setting-row"><span>Payable</span><b>${money(v.balance)} ${statusBadge(v.status)}</b></div>
        <div class="form-actions">
          <button class="btn btn--ghost" data-close>Stop</button>
          <button class="btn btn--ghost" id="bSkip">Skip</button>
          <button class="btn btn--whatsapp" id="bSend" ${ok ? "" : "disabled"}>${icon("whatsapp")}Send & next</button>
        </div>`;
      $("#bSkip").addEventListener("click", () => { i++; step(); });
      $("#bSend").addEventListener("click", () => { if (sendWhatsApp(s)) sent++; i++; step(); });
      $("#bSend").focus();
    };
    openModal("Send vouchers on WhatsApp", "", () => { $(".modal__dialog").classList.add("modal__dialog--wide"); step(); });
  }

  function renderVouchers(root) {
    root.innerHTML = pageHead("Fee Vouchers", "Fee Vouchers", "Generate, print and send fee vouchers to guardians on WhatsApp.",
      `<button class="btn btn--ghost" id="vPrintAll">${icon("printer")}Print all</button><button class="btn btn--whatsapp" id="vWaAll">${icon("whatsapp")}WhatsApp all</button>`) +
      `<div class="grid grid--3" id="vStats"></div>
      <div class="card mt">
        <div class="table-toolbar">
          <div class="input-icon">${icon("search")}<input class="input" id="vQ" placeholder="Search student, ID or guardian…" value="${esc(vchView.q)}"/></div>
          <div class="filters">
            <select class="select" id="vCls"><option value="">All classes</option>${CLASSES.map((c) => `<option ${c === vchView.cls ? "selected" : ""}>${c}</option>`).join("")}</select>
            <select class="select" id="vStatus">
              ${[["pending", "Pending (unpaid + partial)"], ["", "All vouchers"], ["Unpaid", "Unpaid"], ["Partial", "Partial"], ["Paid", "Paid"]]
                .map(([v, l]) => `<option value="${v}" ${v === vchView.status ? "selected" : ""}>${l}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="table-wrap"><table>
          <thead><tr><th>Student</th><th>Class</th><th>Guardian / WhatsApp</th><th>Payable</th><th>Due date</th><th>Status</th><th>Sent</th><th></th></tr></thead>
          <tbody id="vBody"></tbody></table></div>
        <div class="table-foot"><span id="vInfo"></span><span>Vouchers open in WhatsApp with the message ready — you press Send.</span></div>
      </div>`;

    const filtered = () => {
      const q = vchView.q.toLowerCase();
      return state.students
        .filter((s) => s.status === "Active")
        .map((s) => ({ s, v: voucherData(s) }))
        .filter(({ s, v }) =>
          v.status !== "No fee" &&
          (!q || s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q) || s.guardian.toLowerCase().includes(q)) &&
          (!vchView.cls || s.cls === vchView.cls) &&
          (!vchView.status || (vchView.status === "pending" ? v.status !== "Paid" : v.status === vchView.status)))
        .sort((a, b) => a.s.cls.localeCompare(b.s.cls) || a.s.roll - b.s.roll);
    };

    const draw = () => {
      const list = filtered();
      const payable = list.reduce((a, { v }) => a + v.balance, 0);
      const sentCount = list.filter(({ s }) => state.vouchersSent[s.id]).length;
      $("#vStats").innerHTML =
        statCard("Vouchers in view", fmt(list.length), "receipt", "primary", vchView.cls || "All", true, "classes") +
        statCard("Amount payable", money(payable), "wallet", "warning", fmt(list.filter(({ v }) => v.status !== "Paid").length), false, "pending") +
        statCard("Sent on WhatsApp", `${sentCount} / ${list.length}`, "send", "success", list.length ? Math.round((sentCount / list.length) * 100) + "%" : "0%", true, "delivered");
      $("#vBody").innerHTML = list.length ? list.map(({ s, v }) => {
        const sentAt = state.vouchersSent[s.id], ok = !!waNumber(s.phone);
        return `<tr>
          <td><div class="cell-user">${avatar(s.name)}<div>${esc(s.name)}<small>${v.no}</small></div></div></td>
          <td>${esc(s.cls)}</td>
          <td>${esc(s.guardian)}<small style="display:block;color:${ok ? "var(--muted)" : "var(--danger)"}">${esc(s.phone)}${ok ? "" : " · invalid"}</small></td>
          <td><b>${money(v.balance)}</b>${v.items.length > 1 ? `<small style="display:block;color:var(--muted)">${v.items.length} fee items</small>` : ""}</td>
          <td>${v.due}</td>
          <td>${statusBadge(v.status)}</td>
          <td>${sentAt ? `<span class="badge tone-success" title="${new Date(sentAt).toLocaleString()}">Sent</span>` : `<span class="badge badge--plain" style="color:var(--muted)">—</span>`}</td>
          <td><div class="row-actions">
            <button class="icon-btn" data-act="view" data-id="${s.id}" aria-label="View voucher" title="View">${icon("eye")}</button>
            <button class="icon-btn" data-act="print" data-id="${s.id}" aria-label="Print voucher" title="Print">${icon("printer")}</button>
            <button class="icon-btn wa" data-act="wa" data-id="${s.id}" aria-label="Send on WhatsApp" title="WhatsApp" ${ok ? "" : "disabled"}>${icon("whatsapp")}</button>
          </div></td></tr>`;
      }).join("") : `<tr><td colspan="8"><div class="empty">${icon("inbox")}No vouchers match your filters.</div></td></tr>`;
      $("#vInfo").textContent = `${list.length} voucher(s)`;
    };

    $("#vQ").addEventListener("input", (e) => { vchView.q = e.target.value; draw(); });
    $("#vCls").addEventListener("change", (e) => { vchView.cls = e.target.value; draw(); });
    $("#vStatus").addEventListener("change", (e) => { vchView.status = e.target.value; draw(); });
    $("#vPrintAll").addEventListener("click", () => printVouchers(filtered().map(({ s }) => s)));
    $("#vWaAll").addEventListener("click", () => {
      const list = filtered().map(({ s }) => s);
      if (!list.length) { toast("No vouchers to send", "error"); return; }
      bulkWhatsApp(list, draw);
    });
    $("#vBody").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-act]"); if (!b) return;
      const s = state.students.find((x) => x.id === b.dataset.id);
      if (!s) return;
      if (b.dataset.act === "view") viewVoucher(s, draw);
      if (b.dataset.act === "print") printVouchers([s]);
      if (b.dataset.act === "wa" && sendWhatsApp(s)) { toast(`WhatsApp opened for ${s.guardian}`); draw(); }
    });
    draw();
  }

  /* ---------- SETTINGS ---------- */
  function renderSettings(root) {
    const s = state.settings;
    const sw = (key, label, desc) => `<div class="setting-row"><div><b>${label}</b><p>${desc}</p></div><label class="switch"><input type="checkbox" data-key="${key}" ${s[key] ? "checked" : ""}/><span></span></label></div>`;
    root.innerHTML = pageHead("Settings", "Settings", "Manage your profile and preferences.") +
      `<div class="grid grid--1-1">
        <div class="card"><div class="card__head"><h3>Profile</h3></div><div class="card__body">
          <form id="profForm"><div class="form-grid">
            <div class="field field--full"><label>Display name</label><input class="input" name="name" value="${esc(s.name)}"/></div>
            <div class="field field--full"><label>School name</label><input class="input" name="school" value="${esc(s.school)}"/></div>
          </div><div class="form-actions"><button class="btn btn--primary">${icon("save")}Save profile</button></div></form>
        </div></div>
        <div class="card"><div class="card__head"><div><h3>Fee Voucher Details</h3><p>Printed on every voucher and sent on WhatsApp</p></div></div><div class="card__body">
          <form id="vchForm"><div class="form-grid">
            <div class="field field--full"><label>School address</label><input class="input" name="address" value="${esc(s.address)}"/></div>
            <div class="field"><label>School phone</label><input class="input" name="schoolPhone" value="${esc(s.schoolPhone)}"/></div>
            <div class="field"><label>Late fee after due date (Rs)</label><input class="input" type="number" min="0" name="lateFee" value="${esc(s.lateFee)}"/></div>
            <div class="field"><label>Bank name</label><input class="input" name="bankName" value="${esc(s.bankName)}"/></div>
            <div class="field"><label>Account number</label><input class="input" name="bankAccount" value="${esc(s.bankAccount)}"/></div>
          </div><div class="form-actions"><button class="btn btn--primary">${icon("save")}Save voucher details</button></div></form>
        </div></div>
        <div class="card"><div class="card__head"><h3>Preferences</h3></div><div class="card__body">
          ${sw("dark", "Dark mode", "Use a darker colour scheme")}
          ${sw("emailAlerts", "Email alerts", "Send absence emails to guardians")}
          ${sw("smsAlerts", "SMS alerts", "Send SMS when a student is absent")}
          ${sw("autoSave", "Auto-save drafts", "Remember unsaved attendance")}          <div class="setting-row"><div><b>Reset demo data</b><p>Restore the original sample students and records</p></div><button class="btn btn--ghost btn--sm" id="resetData" style="color:var(--danger)">Reset</button></div>
        </div></div>
      </div>`;
    $('[data-key="dark"]').checked = s.theme === "dark";
    root.addEventListener("change", (e) => {
      const k = e.target.dataset.key; if (!k) return;
      if (k === "dark") setTheme(e.target.checked ? "dark" : "light");
      else { s[k] = e.target.checked; saveSettings(); toast("Preference updated"); }
    });
    $("#profForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(e.target));
      s.name = f.name.trim() || "Admin"; s.school = f.school.trim() || "SAMS Public School";
      saveSettings(); $("#profileName").textContent = s.name; toast("Profile saved");
    });
    $("#vchForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(e.target));
      ["address", "schoolPhone", "bankName", "bankAccount"].forEach((k) => (s[k] = f[k].trim()));
      s.lateFee = Math.max(0, +f.lateFee || 0);
      saveSettings(); toast("Voucher details saved");
    });
    $("#resetData").addEventListener("click", () => confirmDialog("Reset all students, attendance and fee records to demo data?", () => {
      ["students", "attendance", "fees", "vouchersSent", "classes"].forEach((k) => localStorage.removeItem("sams_" + k));
      location.reload();
    }));
  }

  /* =========================================================
     ROUTER / SHELL
     ========================================================= */
  const ROUTES = {
    dashboard: ["Dashboard", renderDashboard], students: ["Students", renderStudents], teachers: ["Teachers", renderTeachers],
    attendance: ["Attendance", renderAttendance], classes: ["Classes", renderClasses], fees: ["Fees", renderFees], "issue-fees": ["Issue Fees", renderIssueFees], vouchers: ["Fee Vouchers", renderVouchers],
    exams: ["Exams & Results", renderExams], reports: ["Reports", renderReports], settings: ["Settings", renderSettings],
  };
  let redraw = null;

  function route() {
    const page = (location.hash.slice(1) || "dashboard").split("?")[0];
    const [title, fn] = ROUTES[page] || ROUTES.dashboard;
    const content = $("#content");
    const fresh = content.cloneNode(false); // drop old listeners
    content.replaceWith(fresh);
    fresh.style.animation = "none"; void fresh.offsetWidth; fresh.style.animation = "";
    redraw = fn(fresh) || null;
    $$(".nav-link").forEach((a) => a.classList.toggle("active", a.dataset.page === (ROUTES[page] ? page : "dashboard")));
    document.title = `${title} · SAMS`;
    app.classList.remove("mobile-open");
    window.scrollTo(0, 0);
  }

  const app = $("#app");

  // sidebar toggle (collapse on desktop, slide-in on mobile)
  $("#sidebarToggle").addEventListener("click", () => {
    if (window.innerWidth <= 860) app.classList.toggle("mobile-open");
    else {
      app.classList.toggle("collapsed");
      state.settings.collapsed = app.classList.contains("collapsed");
      saveSettings();
      setTimeout(() => redraw && redraw(), 260);
    }
  });
  $("#sidebarOverlay").addEventListener("click", () => app.classList.remove("mobile-open"));
  if (state.settings.collapsed) app.classList.add("collapsed");

  // theme
  function setTheme(t) {
    state.settings.theme = t; saveSettings();
    document.documentElement.dataset.theme = t;
    $("#themeToggle").innerHTML = icon(t === "dark" ? "sun" : "moon");
  }
  $("#themeToggle").addEventListener("click", () => {
    setTheme(state.settings.theme === "dark" ? "light" : "dark");
    const cb = $('[data-key="dark"]'); if (cb) cb.checked = state.settings.theme === "dark";
  });

  // dropdowns
  const dropdowns = [["#notifBtn", "#notifMenu"], ["#profileBtn", "#profileMenu"]];
  dropdowns.forEach(([btn, menu]) => $(btn).addEventListener("click", (e) => {
    e.stopPropagation();
    const open = $(menu).classList.contains("open");
    $$(".dropdown__menu").forEach((m) => m.classList.remove("open"));
    if (!open) $(menu).classList.add("open");
  }));
  document.addEventListener("click", (e) => { if (!e.target.closest(".dropdown__menu")) $$(".dropdown__menu").forEach((m) => m.classList.remove("open")); });
  $$("#profileMenu a").forEach((a) => a.addEventListener("click", () => $("#profileMenu").classList.remove("open")));

  const NOTIFS = [
    ["alert-circle", "danger", "5 students absent 3 days in a row", "5 min ago"],
    ["wallet", "warning", "12 fee payments due this week", "1 hour ago"],
    ["check-circle", "success", "Grade 7-A attendance submitted", "2 hours ago"],
    ["calendar", "primary", "Parent-Teacher meeting on 12 Dec", "Yesterday"],
  ];
  $("#notifList").innerHTML = NOTIFS.map(([ic, t, p, s], i) =>
    `<li class="${i < 2 ? "unread" : ""}"><div class="dot-icon tone-${t}">${icon(ic)}</div><div><p>${p}</p><small>${s}</small></div></li>`).join("");
  $("#markRead").addEventListener("click", () => { $$("#notifList li").forEach((l) => l.classList.remove("unread")); $("#notifBtn").classList.add("read"); });

  $("#logoutBtn").addEventListener("click", (e) => { e.preventDefault(); toast("You have been logged out (demo)", "info"); });

  // global search -> students page
  const gs = $("#globalSearch");
  gs.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      stuView.q = gs.value.trim(); stuView.page = 1;
      if (location.hash === "#students") route(); else location.hash = "students";
    }
  });
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); gs.focus(); }
    if (e.key === "Escape") { closeModal(); $$(".dropdown__menu").forEach((m) => m.classList.remove("open")); }
  });

  let rt;
  window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => redraw && redraw(), 150); });
  window.addEventListener("hashchange", route);

  // boot
  hydrateIcons();
  setTheme(state.settings.theme);
  $("#profileName").textContent = state.settings.name;
  if (Object.keys(state.attendance).some((k) => k.startsWith(todayISO()))) $("#attBadge").style.display = "none";
  route();
})();