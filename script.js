/* ---------- Icons (inline SVG, no external files) ---------- */
const ICONS = {
  home: '<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  building: '<path d="M4 21V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v17M14 9h5a1 1 0 0 1 1 1v11M3 21h18M8 8h2M8 12h2M8 16h2"/>',
  check: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 12l3 3 5-6"/>',
  tick: '<path d="M5 13l4 4L19 7"/>',
  note: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0M16 5a3.5 3.5 0 0 1 0 7M18 20a6 6 0 0 0-3-5"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  send: '<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
  bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  trophy: '<path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 14v4M8 21h8"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  sort: '<path d="M8 4v16M4 8l4-4 4 4M16 20V4M12 16l4 4 4-4"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 13h18"/>',
};
function icon(name, size = 18) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;
}
function paintIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((n) => {
    n.innerHTML = icon(n.dataset.icon, +n.dataset.size || 18);
  });
}

/* ---------- Config & state ---------- */
const STATUS = {
  applied:     { label: "Applied",     color: "#8b5cf6", icon: "send" },
  response:    { label: "Response",    color: "#eab308", icon: "mail" },
  interview:   { label: "Interview",   color: "#3b82f6", icon: "calendar" },
  shortlisted: { label: "Shortlisted", color: "#22c55e", icon: "tick" },
  offer:       { label: "Offer",       color: "#14b8a6", icon: "trophy" },
  rejected:    { label: "Rejected",    color: "#ef4444", icon: "x" },
};
// how far along the pipeline each status is (used by the funnel)
const RANK = { applied: 0, response: 1, shortlisted: 2, interview: 3, offer: 4, rejected: -1 };
const KEY = "jobtracker-v2";
const uid = () => Math.random().toString(36).slice(2, 9);

const SEED = {
  jobs: [
    { id: uid(), company: "Bajel Projects", role: "Graduate Engineer", date: "2026-12-01", status: "interview", nextStep: "Interview", nextDate: "2026-12-06" },
    { id: uid(), company: "Shapoorji Pallonji", role: "Electrical Trainee", date: "2026-11-30", status: "shortlisted", nextStep: "Technical Round (TBD)", nextDate: "" },
    { id: uid(), company: "HCLTech", role: "GET", date: "2026-11-28", status: "applied", nextStep: "Awaiting Response", nextDate: "" },
    { id: uid(), company: "Infosys", role: "Systems Engineer", date: "2026-11-26", status: "rejected", nextStep: "", nextDate: "" },
    { id: uid(), company: "TCS", role: "Ninja / Digital", date: "2026-11-24", status: "response", nextStep: "Online Assessment", nextDate: "2026-12-05" },
    { id: uid(), company: "L&T", role: "Graduate Engineer", date: "2026-11-22", status: "applied", nextStep: "Awaiting Response", nextDate: "" },
    { id: uid(), company: "MSEB (Internship)", role: "Intern – Electrical", date: "2026-11-20", status: "offer", nextStep: "Joining", nextDate: "2026-12-15" },
  ],
  todos: [
    { id: uid(), text: "Prepare for Bajel interview", done: true },
    { id: uid(), text: "Update resume", done: true },
    { id: uid(), text: "Complete PLC revision", done: false },
    { id: uid(), text: "Apply to 5 more companies", done: false },
    { id: uid(), text: "Follow up on pending applications", done: false },
  ],
  goal: { text: "Get a 20+ LPA job (IT / Analytics)", pct: 65 },
};

let state = load();
let editingId = null;
let sortDir = "desc";

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || structuredClone(SEED); }
  catch { return structuredClone(SEED); }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
}

/* ---------- Helpers ---------- */
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = (d) => new Date(d + "T00:00").toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
const todayStr = () => new Date().toISOString().slice(0, 10);
function initials(name) {
  return name.replace(/\(.*?\)/g, "").trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}
function hue(name) {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 360;
  return h;
}
function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove("show"), 1800);
}
const count = (st) => state.jobs.filter((j) => st.includes(j.status)).length;

/* ---------- Render ---------- */
function renderStats() {
  const items = [
    ["Total Applications", state.jobs.length, "#8b5cf6", "layers"],
    ["Applied", count(["applied"]), "#3b82f6", "send"],
    ["In Process", count(["response", "interview"]), "#6366f1", "users"],
    ["Shortlisted", count(["shortlisted"]), "#22c55e", "tick"],
    ["Offer", count(["offer"]), "#a78bfa", "briefcase"],
    ["Rejected", count(["rejected"]), "#ef4444", "x"],
  ];
  $("stats").innerHTML = items.map(([label, n, c, ic]) =>
    `<div class="stat" style="--c:${c}"><div class="ico">${icon(ic, 24)}</div><div><b>${n}</b><span>${label}</span></div></div>`).join("");
}

function renderFunnel() {
  const reached = (r) => state.jobs.filter((j) => RANK[j.status] >= r || (r === 0 && j.status === "rejected")).length;
  const stages = [
    ["Applied", state.jobs.length],
    ["Under Review", reached(1)],
    ["Shortlisted", reached(2)],
    ["Interview", reached(3)],
    ["Offer", reached(4)],
  ];
  const widths = [100, 82, 64, 48, 34];
  $("funnel").innerHTML =
    `<div class="funnel">${widths.map((w) => `<i style="width:${w}%"></i>`).join("")}</div>
     <ul class="legend">${stages.map(([l, n]) => `<li style="--c:#8b5cf6"><span class="dot"></span>${l}<b>${n}</b></li>`).join("")}</ul>`;
}

function renderDonut() {
  const total = state.jobs.length;
  let acc = 0;
  const parts = Object.entries(STATUS).map(([k, s]) => {
    const n = count([k]);
    const from = acc;
    acc += total ? (n / total) * 100 : 0;
    return { k, s, n, from, to: acc };
  });
  const bg = total
    ? `conic-gradient(${parts.map((p) => `${p.s.color} ${p.from}% ${p.to}%`).join(",")})`
    : "#2a2745";
  $("donut").innerHTML =
    `<div class="donut" style="background:${bg}"><div><b>${total}</b>Applications</div></div>
     <ul class="legend">${parts.map((p) =>
       `<li style="--c:${p.s.color}"><span class="dot"></span>${p.s.label}<b>${total ? Math.round((p.n / total) * 100) : 0}%</b></li>`).join("")}</ul>`;
}

function renderGoal() {
  const g = state.goal;
  $("goal").innerHTML =
    `<h2>${icon("target", 30)} My Goal</h2>
     <p>${esc(g.text)}</p>
     <div class="bar"><div><i style="width:${g.pct}%"></i></div><b>${g.pct}%</b></div>
     <button class="ghost" data-act="editGoal">Edit goal</button>`;
}

function renderTable() {
  const q = $("search").value.trim().toLowerCase();
  const f = $("statusFilter").value;
  const list = state.jobs
    .filter((j) => (f === "all" || j.status === f) &&
      `${j.company} ${j.role} ${j.nextStep}`.toLowerCase().includes(q))
    .sort((a, b) => (sortDir === "desc" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));

  $("rows").innerHTML = list.length ? list.map((j) => {
    const s = STATUS[j.status];
    const next = j.nextStep ? esc(j.nextStep) + (j.nextDate ? " – " + fmt(j.nextDate).slice(0, 6) : "") : "—";
    return `<tr>
      <td><div class="company"><span class="logo" style="background:hsl(${hue(j.company)} 55% 42%)">${esc(initials(j.company))}</span>${esc(j.company)}</div></td>
      <td>${esc(j.role)}</td>
      <td>${fmt(j.date)}</td>
      <td><span class="badge" style="--c:${s.color}">${icon(s.icon, 15)}${s.label}</span></td>
      <td>${next}</td>
      <td><div class="act-wrap">
        <button class="act" data-act="edit" data-id="${j.id}" aria-label="Edit ${esc(j.company)}">${icon("edit")}</button>
        <button class="act" data-act="del" data-id="${j.id}" aria-label="Delete ${esc(j.company)}">${icon("trash")}</button>
      </div></td></tr>`;
  }).join("") : `<tr><td colspan="6" class="empty-row">No applications found. Click “Add Application” to start.</td></tr>`;
}

function renderUpcoming() {
  const list = state.jobs
    .filter((j) => j.nextDate && j.nextDate >= todayStr() && j.status !== "rejected")
    .sort((a, b) => a.nextDate.localeCompare(b.nextDate))
    .slice(0, 4);
  $("upcoming").innerHTML = list.length ? list.map((j) => {
    const d = new Date(j.nextDate + "T00:00");
    return `<div class="up"><div class="day"><b>${String(d.getDate()).padStart(2, "0")}</b><span>${d.toLocaleDateString("en-GB", { month: "short" })}</span></div>
      <div>${esc(j.company)} – ${esc(j.nextStep || "Next step")}<small>${esc(j.role)}</small></div></div>`;
  }).join("") : `<p class="muted">Nothing scheduled. Add a next step date to an application.</p>`;
}

function renderTodos() {
  const done = state.todos.filter((t) => t.done).length;
  $("todoCount").textContent = `${done} / ${state.todos.length} Completed`;
  $("todos").innerHTML = state.todos.map((t) =>
    `<li class="${t.done ? "done" : ""}">
      <input type="checkbox" data-act="toggle" data-id="${t.id}" ${t.done ? "checked" : ""} aria-label="Mark done">
      <span>${esc(t.text)}</span>
      <button class="act" data-act="delTodo" data-id="${t.id}" aria-label="Delete task">${icon("x", 16)}</button></li>`).join("");
}

function renderAll() {
  renderStats(); renderFunnel(); renderDonut(); renderGoal();
  renderTable(); renderUpcoming(); renderTodos();
}

/* ---------- Dialog ---------- */
const dialog = $("dialog");
const form = $("form");

function openDialog(job) {
  editingId = job ? job.id : null;
  $("dialogTitle").textContent = job ? "Edit Application" : "Add Application";
  form.reset();
  form.date.value = todayStr();
  if (job) for (const k of ["company", "role", "date", "status", "nextStep", "nextDate"]) form.elements[k].value = job[k] || "";
  dialog.showModal();
}

form.addEventListener("submit", () => {
  const data = Object.fromEntries(new FormData(form));
  if (editingId) state.jobs = state.jobs.map((j) => (j.id === editingId ? { ...j, ...data } : j));
  else state.jobs.push({ id: uid(), ...data });
  save(); renderAll();
  toast(editingId ? "Application updated" : "Application added");
});

/* ---------- Events ---------- */
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-act]");
  if (!b) return;
  const id = b.dataset.id;
  switch (b.dataset.act) {
    case "edit": openDialog(state.jobs.find((j) => j.id === id)); break;
    case "del": {
      const j = state.jobs.find((x) => x.id === id);
      if (confirm(`Delete ${j.company}?`)) { state.jobs = state.jobs.filter((x) => x.id !== id); save(); renderAll(); toast("Application deleted"); }
      break;
    }
    case "delTodo": state.todos = state.todos.filter((t) => t.id !== id); save(); renderTodos(); break;
    case "editGoal": {
      const text = prompt("Your goal:", state.goal.text);
      if (text === null) break;
      const pct = parseInt(prompt("Progress (0-100):", state.goal.pct), 10);
      state.goal = { text: text.trim() || state.goal.text, pct: isNaN(pct) ? state.goal.pct : Math.min(100, Math.max(0, pct)) };
      save(); renderGoal();
      break;
    }
  }
});

document.addEventListener("change", (e) => {
  if (e.target.dataset.act === "toggle") {
    const t = state.todos.find((x) => x.id === e.target.dataset.id);
    t.done = e.target.checked; save(); renderTodos();
  }
});

$("todoForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = $("todoInput");
  state.todos.push({ id: uid(), text: input.value.trim(), done: false });
  input.value = ""; save(); renderTodos();
});

$("addBtn").onclick = () => openDialog(null);
$("cancelBtn").onclick = () => dialog.close();
$("search").oninput = renderTable;
$("statusFilter").onchange = renderTable;
$("sortBtn").onclick = () => { sortDir = sortDir === "desc" ? "asc" : "desc"; renderTable(); toast(sortDir === "desc" ? "Newest first" : "Oldest first"); };

$("nav").addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (!a) return;
  e.preventDefault();
  if (a.hasAttribute("data-soon")) return toast("Coming soon");
  document.querySelectorAll("#nav a").forEach((n) => n.classList.toggle("active", n === a));
  $(a.dataset.target).scrollIntoView({ behavior: "smooth", block: "start" });
});

/* ---------- Init ---------- */
$("today").textContent = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
$("statusFilter").innerHTML = `<option value="all">All Status</option>` +
  Object.entries(STATUS).map(([k, s]) => `<option value="${k}">${s.label}</option>`).join("");
form.status.innerHTML = Object.entries(STATUS).map(([k, s]) => `<option value="${k}">${s.label}</option>`).join("");
paintIcons();
renderAll();
