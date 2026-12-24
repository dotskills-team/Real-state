"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { tr } from "./i18n";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AreaChart, BarChart, Donut, Spark, HBars, Funnel } from "./charts";
import * as D from "./data";

const I = {
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  building: "M4 21V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v17M15 9h4a1 1 0 0 1 1 1v11M3 21h18M8 7h3M8 11h3M8 15h3",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  file: "M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8zM14 3v5h5M9 13h6M9 17h6",
  wallet: "M3 7a2 2 0 0 1 2-2h13v4M3 7v11a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1H5a2 2 0 0 1-2-2M16 14h2",
  id: "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM8 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4M5 16a3 3 0 0 1 6 0M14 9h5M14 13h4",
  cash: "M2 7h20v10H2zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4M6 10v.01M18 14v.01",
  chart: "M4 20V10M10 20V4M16 20v-8M22 20H2",
  bell: "M6 9a6 6 0 1 1 12 0c0 6 2 7 2 7H4s2-1 2-7M10 20a2 2 0 0 0 4 0",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14M21 21l-4.3-4.3",
  menu: "M3 6h18M3 12h18M3 18h18",
  out: "M9 21H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h4M16 17l5-5-5-5M21 12H9",
  down: "M12 3v12M7 10l5 5 5-5M4 21h16",
  plus: "M12 5v14M5 12h14",
  check: "M5 12.5 9.5 17 19 7.5",
  x: "M6 6l12 12M18 6 6 18",
  up: "M7 17 17 7M8 7h9v9",
};
const Ico = ({ n, s = 18 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={I[n]} /></svg>
);

const LangCtx = createContext("en");
const useT = () => { const l = useContext(LangCtx); return (s) => tr(l, s); };
const sum = (a) => a.reduce((x, y) => x + y, 0);

function Kpi({ label, value, delta, up = true, data, color }) {
  const T = useT();
  return (
    <div className="d-kpi">
      <div className="d-kpi-top"><span>{T(label)}</span>{data && <Spark data={data} color={color} />}</div>
      <b>{value}</b>
      {delta && <em className={up ? "up" : "down"}><Ico n="up" s={13} />{delta}</em>}
    </div>
  );
}
const Card = ({ title, sub, action, children, className = "" }) => { const T = useT(); return (
  <section className={"d-card " + className}>
    {(title || action) && (
      <header><div><h3>{T(title)}</h3>{sub && <p>{T(sub)}</p>}</div>{action}</header>
    )}
    {children}
  </section>
); };
const Pill = ({ t: txt }) => {
  const T = useT(); const t = txt;
  const c = { Confirmed: "g", Completed: "g", Active: "g", Approved: "g", Present: "g", Paid: "g", Pending: "o", Probation: "o", Late: "o", Hold: "o", Cancelled: "r", Absent: "r", "On leave": "b", Draft: "b" }[t] || "b";
  return <span className={"d-pill " + c}>{T(t)}</span>;
};

/* ---------------- OVERVIEWS ---------------- */
function OverviewAdmin() {
  return (
    <>
      <div className="d-kpis">
        <Kpi label="Revenue (YTD)" value={"$" + sum(D.SALES).toFixed(1) + "M"} delta="18.2% vs last year" data={D.SALES} color="#e4002b" />
        <Kpi label="Units sold" value="233" delta="12.5%" data={D.BOOKINGS} color="#0f9d74" />
        <Kpi label="Active leads" value="420" delta="9.1%" data={[8, 10, 9, 12, 14, 13, 16]} color="#1d4ed8" />
        <Kpi label="Collection due" value="$184K" delta="4.2% lower" up={false} data={[9, 8, 9, 7, 8, 6, 5]} color="#f59e0b" />
        <Kpi label="Employees" value="38" delta="3 new" data={[30, 31, 33, 34, 35, 38]} color="#7c3aed" />
      </div>
      <div className="d-grid g-2-1">
        <Card title="Sales vs collection" sub="Monthly, in $ millions"><AreaChart data={D.SALES} extra={{ data: D.COLLECT, color: "#1d4ed8" }} labels={D.MONTHS} unit="M" /></Card>
        <Card title="Lead sources" sub="Last 90 days"><Donut items={D.LEAD_SOURCES} center="420" sub="leads" /></Card>
      </div>
      <div className="d-grid g-1-1-1">
        <Card title="Project progress" sub="Construction status">
          <ul className="d-proj">{D.PROJECTS.map((p) => (
            <li key={p.name}><div><b>{p.name}</b><span>{p.area}</span></div><div className="bar"><i style={{ width: p.progress + "%" }} /></div><em>{p.progress}%</em></li>
          ))}</ul>
        </Card>
        <Card title="Recent activity"><ul className="d-feed">{D.ACTIVITY.map((a, i) => <li key={i}><i style={{ background: a.c }} /><div><p>{a.text}</p><span>{a.t}</span></div></li>)}</ul></Card>
        <Card title="Today's tasks"><Tasks /></Card>
      </div>
    </>
  );
}
function Tasks() {
  const [t, setT] = useState(D.TASKS);
  return (
    <ul className="d-tasks">{t.map((x, i) => (
      <li key={i} className={x.done ? "done" : ""} onClick={() => setT(t.map((y, k) => (k === i ? { ...y, done: !y.done } : y)))}>
        <i>{x.done && <Ico n="check" s={12} />}</i><span>{x.text}</span>
      </li>
    ))}</ul>
  );
}
function OverviewSales() {
  return (
    <>
      <div className="d-kpis">
        <Kpi label="New leads (month)" value="142" delta="14%" data={[8, 11, 10, 13, 15, 14, 18]} color="#1d4ed8" />
        <Kpi label="Site visits" value="64" delta="8%" data={[5, 7, 6, 9, 8, 10, 11]} color="#f59e0b" />
        <Kpi label="Bookings" value="21" delta="23%" data={D.BOOKINGS} color="#0f9d74" />
        <Kpi label="Conversion" value="12.9%" delta="1.4 pts" data={[9, 10, 10, 11, 12, 13]} color="#e4002b" />
      </div>
      <div className="d-grid g-2-1">
        <Card title="Bookings trend" sub="Units booked per month"><AreaChart data={D.BOOKINGS} labels={D.MONTHS} color="#0f9d74" /></Card>
        <Card title="Sales funnel" sub="Lead to booking"><Funnel steps={D.FUNNEL} /></Card>
      </div>
      <div className="d-grid g-1-1-1">
        <Card title="Lead sources"><Donut items={D.LEAD_SOURCES} center="420" sub="leads" /></Card>
        <Card title="Top agents" sub="Bookings this year"><HBars items={D.AGENTS} /></Card>
        <Card title="Today's tasks"><Tasks /></Card>
      </div>
    </>
  );
}
function OverviewAccounts() {
  return (
    <>
      <div className="d-kpis">
        <Kpi label="Collected (month)" value="$512K" delta="11%" data={D.COLLECT} color="#0f9d74" />
        <Kpi label="Outstanding" value="$184K" delta="4.2% lower" up={false} data={[9, 8, 9, 7, 8, 6, 5]} color="#f59e0b" />
        <Kpi label="Overdue" value="$38K" delta="6 customers" up={false} data={[3, 4, 3, 5, 4, 4, 3]} color="#e4002b" />
        <Kpi label="Net profit (YTD)" value="$19.4M" delta="16%" data={D.SALES} color="#1d4ed8" />
      </div>
      <div className="d-grid g-2-1">
        <Card title="Income vs expense" sub="Monthly, in $ millions"><BarChart labels={D.MONTHS} unit="M" series={[{ name: "Income", color: "#0f9d74", data: D.COLLECT }, { name: "Expense", color: "#e4002b", data: D.EXPENSE }]} /></Card>
        <Card title="Expense breakdown"><Donut items={[{ label: "Construction", value: 58, color: "#e4002b" }, { label: "Payroll", value: 18, color: "#1d4ed8" }, { label: "Marketing", value: 9, color: "#f59e0b" }, { label: "Admin", value: 8, color: "#0f9d74" }, { label: "Other", value: 7, color: "#7c3aed" }]} center="$2.6M" sub="this month" /></Card>
      </div>
      <Card title="Installments due" sub="Next 7 days"><DuesTable /></Card>
    </>
  );
}
function OverviewHR() {
  return (
    <>
      <div className="d-kpis">
        <Kpi label="Total employees" value="38" delta="3 new" data={[30, 31, 33, 34, 35, 38]} color="#7c3aed" />
        <Kpi label="Present today" value="35" delta="92%" data={[33, 34, 32, 36, 35, 35]} color="#0f9d74" />
        <Kpi label="On leave" value="2" data={[1, 2, 3, 2, 2, 2]} color="#f59e0b" />
        <Kpi label="Monthly payroll" value="$61K" delta="5.2%" data={D.PAYROLL} color="#e4002b" />
      </div>
      <div className="d-grid g-2-1">
        <Card title="Attendance this week" sub="Present vs absent"><BarChart labels={D.ATTENDANCE_WEEK.map((a) => a.label)} series={[{ name: "Present", color: "#0f9d74", data: D.ATTENDANCE_WEEK.map((a) => a.present) }, { name: "Absent", color: "#e4002b", data: D.ATTENDANCE_WEEK.map((a) => a.absent) }]} /></Card>
        <Card title="By department"><Donut items={D.DEPTS} center="38" sub="employees" /></Card>
      </div>
      <Card title="Leave requests"><LeaveList /></Card>
    </>
  );
}
function LeaveList() {
  const [l, setL] = useState(D.LEAVES);
  return (
    <ul className="d-leaves">{l.map((x, i) => (
      <li key={i}>
        <div className="av">{x.name.split(" ").slice(-2).map((n) => n[0]).join("")}</div>
        <div><b>{x.name}</b><span>{x.type} · {x.days}</span></div>
        {x.state === "Pending" ? (
          <div className="act"><button onClick={() => setL(l.map((y, k) => (k === i ? { ...y, state: "Approved" } : y)))}>Approve</button><button className="ghost" onClick={() => setL(l.map((y, k) => (k === i ? { ...y, state: "Cancelled" } : y)))}>Reject</button></div>
        ) : <Pill t={x.state === "Cancelled" ? "Cancelled" : x.state} />}
      </li>
    ))}</ul>
  );
}
function DuesTable({ toast }) {
  return (
    <div className="d-table-wrap"><table className="d-table">
      <thead><tr><th>Customer</th><th>Unit</th><th>Amount</th><th>Due</th><th /></tr></thead>
      <tbody>{D.DUES.map((r) => (
        <tr key={r.customer}><td><b>{r.customer}</b></td><td>{r.unit}</td><td>{r.amount}</td><td><span className={"d-due " + r.state}>{r.due}</span></td>
          <td className="r"><button className="d-btn sm" onClick={() => toast && toast("Reminder sent to " + r.customer)}>Send reminder</button></td></tr>
      ))}</tbody>
    </table></div>
  );
}

/* ---------------- MODULE VIEWS ---------------- */
function Projects() {
  const [sel, setSel] = useState(0);
  const p = D.PROJECTS[sel];
  const counts = { sold: 0, booked: 0, available: 0, hold: 0 };
  D.UNITS.flat().forEach((u) => counts[u.status]++);
  return (
    <>
      <div className="d-projects">{D.PROJECTS.map((x, i) => (
        <button key={x.name} className={"d-pcard " + (i === sel ? "on" : "")} onClick={() => setSel(i)}>
          <b>{x.name}</b><span>{x.area}</span>
          <div className="bar"><i style={{ width: x.progress + "%" }} /></div>
          <small>{x.progress}% · {x.status} · {x.sold}/{x.units} sold</small>
        </button>
      ))}</div>
      <div className="d-grid g-2-1">
        <Card title={p.name + " · unit map"} sub="Click a unit for details" action={<div className="d-legend2">{Object.keys(counts).map((k) => <span key={k}><i className={"u " + k} />{k} <b>{counts[k]}</b></span>)}</div>}>
          <UnitMap />
        </Card>
        <Card title="Project details">
          <dl className="d-dl"><dt>Location</dt><dd>{p.area}</dd><dt>Status</dt><dd>{p.status}</dd><dt>Handover</dt><dd>{p.handover}</dd><dt>Total units</dt><dd>{p.units}</dd><dt>Sold</dt><dd>{p.sold} ({Math.round((p.sold / p.units) * 100)}%)</dd><dt>Construction</dt><dd>{p.progress}% complete</dd></dl>
          <Donut items={[{ label: "Sold", value: p.sold, color: "#e4002b" }, { label: "Available", value: p.units - p.sold, color: "#e8e4d8" }]} center={Math.round((p.sold / p.units) * 100) + "%"} sub="sold" />
        </Card>
      </div>
    </>
  );
}
function UnitMap() {
  const [u, setU] = useState(null);
  return (
    <>
      <div className="d-units">{D.UNITS.map((row, f) => (
        <div className="row" key={f}><span className="fl">F{8 - f}</span>{row.map((x) => <button key={x.id} className={"u " + x.status + (u && u.id === x.id ? " on" : "")} onClick={() => setU(x)}>{x.id}</button>)}</div>
      ))}</div>
      {u && <div className="d-unitinfo"><b>Unit {u.id}</b> · <Pill t={u.status[0].toUpperCase() + u.status.slice(1)} /> · 3 bed · 1,450 sq ft · ${(80 + (u.id.charCodeAt(0) % 9) * 6)}K</div>}
    </>
  );
}
function Leads({ toast }) {
  const [leads, setLeads] = useState(D.LEADS);
  const move = (id) => { setLeads(leads.map((l) => (l.id === id && l.stage < 4 ? { ...l, stage: l.stage + 1 } : l))); toast("Lead moved to next stage"); };
  return (
    <>
      <div className="d-bar"><p>{leads.length} leads in pipeline</p><button className="d-btn" onClick={() => toast("Add lead form (demo)")}><Ico n="plus" s={15} />Add lead</button></div>
      <div className="d-kanban">{D.STAGES.map((s, si) => (
        <div className="col" key={s}>
          <h4>{s}<em>{leads.filter((l) => l.stage === si).length}</em></h4>
          {leads.filter((l) => l.stage === si).map((l) => (
            <div className="kc" key={l.id}>
              <b>{l.name}</b><span>{l.interest}</span>
              <div className="meta"><em>{l.budget}</em><small>{l.src}</small></div>
              <div className="foot"><i>{l.agent[0]}</i><span>{l.agent}</span>{l.stage < 4 && <button onClick={() => move(l.id)}>Move →</button>}</div>
            </div>
          ))}
        </div>
      ))}</div>
    </>
  );
}
function Bookings({ toast }) {
  const [q, setQ] = useState("");
  const rows = D.BOOKINGS_LIST.filter((r) => (r.customer + r.unit + r.id).toLowerCase().includes(q.toLowerCase()));
  return (
    <Card title="Bookings" sub="Latest bookings and payment progress" action={<div className="d-act"><input className="d-input" placeholder="Search bookings" value={q} onChange={(e) => setQ(e.target.value)} /><button className="d-btn" onClick={() => toast("New booking form (demo)")}><Ico n="plus" s={15} />New booking</button></div>}>
      <div className="d-table-wrap"><table className="d-table">
        <thead><tr><th>ID</th><th>Customer</th><th>Unit</th><th>Value</th><th>Paid</th><th>Date</th><th>Status</th></tr></thead>
        <tbody>{rows.map((r) => (
          <tr key={r.id}><td>{r.id}</td><td><b>{r.customer}</b></td><td>{r.unit}</td><td>{r.amount}</td>
            <td><div className="mini"><i style={{ width: r.paid + "%" }} /></div><small>{r.paid}%</small></td><td>{r.date}</td><td><Pill t={r.status} /></td></tr>
        ))}</tbody>
      </table></div>
    </Card>
  );
}
function Payments({ toast }) {
  return (
    <>
      <div className="d-kpis">
        <Kpi label="Received today" value="$24,300" delta="3 payments" data={[3, 5, 4, 6, 5, 7]} color="#0f9d74" />
        <Kpi label="This month" value="$512K" delta="11%" data={D.COLLECT} color="#1d4ed8" />
        <Kpi label="Overdue" value="$38K" delta="6 customers" up={false} data={[3, 4, 3, 5, 4, 4]} color="#e4002b" />
        <Kpi label="Upcoming (7d)" value="$96K" data={[5, 6, 5, 7, 8, 9]} color="#f59e0b" />
      </div>
      <div className="d-grid g-2-1">
        <Card title="Collections" sub="Monthly, in $ millions"><AreaChart data={D.COLLECT} labels={D.MONTHS} color="#0f9d74" unit="M" /></Card>
        <Card title="Payment methods"><Donut items={[{ label: "Bank transfer", value: 52, color: "#1d4ed8" }, { label: "Cheque", value: 24, color: "#f59e0b" }, { label: "bKash / Nagad", value: 16, color: "#e4002b" }, { label: "Cash", value: 8, color: "#0f9d74" }]} center="$512K" sub="this month" /></Card>
      </div>
      <Card title="Installments due" sub="Send reminders in one click" action={<button className="d-btn" onClick={() => toast("Receipt generated (demo)")}><Ico n="down" s={15} />Generate receipt</button>}><DuesTable toast={toast} /></Card>
    </>
  );
}
function Employees({ toast }) {
  const [q, setQ] = useState("");
  const [dept, setDept] = useState("All");
  const [open, setOpen] = useState(null);
  const depts = ["All", ...new Set(D.EMPLOYEES.map((e) => e.dept))];
  const rows = D.EMPLOYEES.filter((e) => (dept === "All" || e.dept === dept) && (e.name + e.role).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <div className="d-chips">{depts.map((d) => <button key={d} className={d === dept ? "on" : ""} onClick={() => setDept(d)}>{d}</button>)}</div>
      <Card title="Employees" sub={rows.length + " people"} action={<div className="d-act"><input className="d-input" placeholder="Search name or role" value={q} onChange={(e) => setQ(e.target.value)} /><button className="d-btn" onClick={() => toast("Add employee form (demo)")}><Ico n="plus" s={15} />Add employee</button></div>}>
        <div className="d-table-wrap"><table className="d-table">
          <thead><tr><th>Employee</th><th>ID</th><th>Department</th><th>Salary</th><th>Today</th><th>Status</th></tr></thead>
          <tbody>{rows.map((e) => (
            <tr key={e.id} className="click" onClick={() => setOpen(e)}>
              <td><div className="who"><i>{e.name.replace("Eng. ", "").split(" ").map((n) => n[0]).slice(0, 2).join("")}</i><div><b>{e.name}</b><small>{e.role}</small></div></div></td>
              <td>{e.id}</td><td>{e.dept}</td><td>${e.salary.toLocaleString()}</td><td><Pill t={e.att} /></td><td><Pill t={e.status} /></td>
            </tr>
          ))}</tbody>
        </table></div>
      </Card>
      {open && (
        <div className="d-modal" onClick={() => setOpen(null)}><div className="d-sheet" onClick={(e) => e.stopPropagation()}>
          <button className="x" onClick={() => setOpen(null)}><Ico n="x" /></button>
          <div className="who big"><i>{open.name.replace("Eng. ", "").split(" ").map((n) => n[0]).slice(0, 2).join("")}</i><div><b>{open.name}</b><small>{open.role} · {open.dept}</small></div></div>
          <dl className="d-dl"><dt>Employee ID</dt><dd>{open.id}</dd><dt>Monthly salary</dt><dd>${open.salary.toLocaleString()}</dd><dt>Status</dt><dd>{open.status}</dd><dt>Today</dt><dd>{open.att}</dd><dt>Joined</dt><dd>Mar 2022</dd><dt>Leave balance</dt><dd>12 days</dd></dl>
          <button className="d-btn" onClick={() => { toast("Profile opened (demo)"); setOpen(null); }}>View full profile</button>
        </div></div>
      )}
    </>
  );
}
function Salary({ toast }) {
  const [slip, setSlip] = useState(null);
  const [state, setState] = useState("Draft");
  const gross = sum(D.EMPLOYEES.map((e) => e.salary));
  const ded = Math.round(gross * 0.07);
  return (
    <>
      <div className="d-kpis">
        <Kpi label="Gross payroll" value={"$" + gross.toLocaleString()} delta="5.2%" data={D.PAYROLL} color="#e4002b" />
        <Kpi label="Deductions" value={"$" + ded.toLocaleString()} data={[4, 4, 5, 5, 6, 6]} color="#f59e0b" />
        <Kpi label="Net payable" value={"$" + (gross - ded).toLocaleString()} data={D.PAYROLL} color="#0f9d74" />
        <Kpi label="Payroll status" value={state} data={[1, 2, 3]} color="#1d4ed8" />
      </div>
      <div className="d-grid g-2-1">
        <Card title="Payroll trend" sub="Total salary paid, $ thousands"><BarChart labels={D.PAYROLL_MONTHS} unit="K" series={[{ name: "Payroll", color: "#e4002b", data: D.PAYROLL }]} /></Card>
        <Card title="Run payroll" sub="December 2026">
          <ol className="d-steps"><li className="ok">Attendance locked</li><li className="ok">Allowances & deductions applied</li><li className={state !== "Draft" ? "ok" : ""}>Approval</li><li className={state === "Paid" ? "ok" : ""}>Payment</li></ol>
          <div className="d-actions">
            {state === "Draft" && <button className="d-btn" onClick={() => { setState("Approved"); toast("Payroll approved"); }}>Approve payroll</button>}
            {state === "Approved" && <button className="d-btn" onClick={() => { setState("Paid"); toast("Salaries marked as paid"); }}>Mark as paid</button>}
            {state === "Paid" && <span className="d-pill g">Paid · 23 Dec</span>}
          </div>
        </Card>
      </div>
      <Card title="Salary sheet" sub="Click a row for the payslip" action={<button className="d-btn" onClick={() => toast("Salary register exported (demo)")}><Ico n="down" s={15} />Export</button>}>
        <div className="d-table-wrap"><table className="d-table">
          <thead><tr><th>Employee</th><th>Department</th><th>Basic</th><th>Allowance</th><th>Deduction</th><th>Net pay</th><th>Status</th></tr></thead>
          <tbody>{D.EMPLOYEES.map((e) => { const a = Math.round(e.salary * 0.12), d = Math.round(e.salary * 0.07); return (
            <tr key={e.id} className="click" onClick={() => setSlip({ e, a, d })}><td><b>{e.name}</b><small className="blk">{e.role}</small></td><td>{e.dept}</td><td>${e.salary.toLocaleString()}</td><td>${a}</td><td>-${d}</td><td><b>${(e.salary + a - d).toLocaleString()}</b></td><td><Pill t={state === "Paid" ? "Paid" : state === "Approved" ? "Approved" : "Draft"} /></td></tr>); })}</tbody>
        </table></div>
      </Card>
      {slip && (
        <div className="d-modal" onClick={() => setSlip(null)}><div className="d-sheet" onClick={(e) => e.stopPropagation()}>
          <button className="x" onClick={() => setSlip(null)}><Ico n="x" /></button>
          <small className="eyebrow">PAYSLIP · DECEMBER 2026</small>
          <h3>{slip.e.name}</h3><p className="mute">{slip.e.role} · {slip.e.id}</p>
          <dl className="d-dl"><dt>Basic salary</dt><dd>${slip.e.salary.toLocaleString()}</dd><dt>Allowances</dt><dd>+${slip.a}</dd><dt>Deductions (tax, PF)</dt><dd>-${slip.d}</dd><dt className="tot">Net pay</dt><dd className="tot">${(slip.e.salary + slip.a - slip.d).toLocaleString()}</dd></dl>
          <button className="d-btn" onClick={() => { toast("Payslip downloaded (demo)"); setSlip(null); }}><Ico n="down" s={15} />Download PDF</button>
        </div></div>
      )}
    </>
  );
}
function Reports({ role, toast }) {
  const groups = role === "admin" ? ["sales", "finance", "hr"] : role === "sales" ? ["sales"] : role === "accountant" ? ["finance"] : ["hr"];
  const titles = { sales: "Sales & inventory", finance: "Finance & payroll", hr: "People & HR" };
  return (
    <>
      <div className="d-kpis k3">
        <Kpi label="Reports available" value={groups.reduce((a, g) => a + D.REPORTS[g].length, 0)} />
        <Kpi label="Scheduled" value="3" />
        <Kpi label="Last generated" value="Today" />
      </div>
      {groups.map((g) => (
        <Card key={g} title={titles[g]}>
          <div className="d-reports">{D.REPORTS[g].map((r) => (
            <div className="rp" key={r.name}><span className="tag">{r.tag}</span><h4>{r.name}</h4><p>{r.desc}</p>
              <div><button className="d-btn sm" onClick={() => toast(r.name + " opened (demo)")}>View</button><button className="d-btn sm ghost" onClick={() => toast("Exported as PDF (demo)")}><Ico n="down" s={14} />PDF</button><button className="d-btn sm ghost" onClick={() => toast("Exported as Excel (demo)")}>Excel</button></div></div>
          ))}</div>
        </Card>
      ))}
    </>
  );
}

function Table({ title, add, cols, rows, toast }) {
  const T = useT();
  const [q, setQ] = useState("");
  const f = rows.filter((r) => JSON.stringify(r).toLowerCase().includes(q.toLowerCase()));
  return (
    <Card title={title} sub={f.length + " records"} action={<div className="d-act"><input className="d-input" placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} /><button className="d-btn" onClick={() => toast(add + " form (demo)")}><Ico n="plus" s={15} />{add}</button></div>}>
      <div className="d-table-wrap"><table className="d-table"><thead><tr>{cols.map((c) => <th key={c[0]}>{T(c[0])}</th>)}</tr></thead>
        <tbody>{f.map((r, i) => <tr key={i}>{cols.map((c) => <td key={c[0]}>{c[2] ? <Pill t={r[c[1]]} /> : c[1] === "paid" ? <><div className="mini"><i style={{ width: r.paid + "%" }} /></div><small>{r.paid}%</small></> : c[1] === "name" ? <b>{r[c[1]]}</b> : r[c[1]]}</td>)}</tr>)}</tbody></table></div>
    </Card>
  );
}
function Settings({ toast }) {
  const [on, setOn] = useState({ email: true, sms: false, backup: true, twofa: false });
  const rows = [["email", "Email notifications"], ["sms", "SMS alerts for due installments"], ["backup", "Daily automatic backup"], ["twofa", "Two-factor login"]];
  return (
    <Card title="Settings" sub="Company & system preferences">
      <dl className="d-dl"><dt>Company</dt><dd>Bismillah Golden Homes Limited</dd><dt>Address</dt><dd>Sector 7, Uttara, Dhaka</dd><dt>Currency</dt><dd>USD ($)</dd></dl>
      <ul className="d-set">{rows.map(([k, l]) => <li key={k}><span>{l}</span><button className={"sw " + (on[k] ? "on" : "")} onClick={() => { setOn({ ...on, [k]: !on[k] }); toast("Setting updated"); }}><i /></button></li>)}</ul>
    </Card>
  );
}

function stageClass(i, s) { return i < s ? "done" : i === s ? "now" : ""; }
function Imports() {
  const T = useT(); const lang = useContext(LangCtx);
  return (
    <div className="d-soon big"><b>{T("Coming soon")}</b><span>{lang === "bn" ? "আমদানি ব্যবসা মডিউল শীঘ্রই আসছে।" : "The Import Business module is coming soon."}</span></div>
  );
}

/* ---------------- SHELL ---------------- */
export default function DashApp() {
  const router = useRouter();
  const [role, setRole] = useState(null);
  const [view, setView] = useState("overview");
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [lang, setLang] = useState("en");
  useEffect(() => { const l = localStorage.getItem("bgh_lang"); if (l) setLang(l); }, []);
  const toggleLang = () => { const n = lang === "en" ? "bn" : "en"; setLang(n); localStorage.setItem("bgh_lang", n); window.dispatchEvent(new CustomEvent("bgh-lang", { detail: n })); };
  const T = (s) => tr(lang, s);

  useEffect(() => {
    const r = sessionStorage.getItem("bgh_role");
    if (!r || !D.ROLES[r]) router.replace("/login");
    else setRole(r);
  }, [router]);

  const toast = (m) => { setToastMsg(m); clearTimeout(window.__t); window.__t = setTimeout(() => setToastMsg(""), 2400); };
  const switchRole = (r) => { sessionStorage.setItem("bgh_role", r); setRole(r); setView("overview"); setMenu(false); toast("Switched to " + D.ROLES[r].label + " view"); };
  const logout = () => { sessionStorage.removeItem("bgh_role"); router.push("/login"); };

  const R = role && D.ROLES[role];
  const content = useMemo(() => {
    if (!role) return null;
    if (view === "overview") return { admin: <OverviewAdmin />, sales: <OverviewSales />, accountant: <OverviewAccounts />, hr: <OverviewHR /> }[role];
    return { projects: <Projects />, imports: <Imports />, customers: <Table toast={toast} title="Customers" add="Add customer" cols={[["Name","name"],["Phone","phone"],["Unit","unit"],["Type","type"],["Value","value"],["Since","since"]]} rows={D.CUSTOMERS} />, visits: <Table toast={toast} title="Site visits" add="Schedule visit" cols={[["When","when"],["Visitor","name"],["Project","project"],["Agent","agent"],["Status","state",1]]} rows={D.VISITS} />, expenses: <Table toast={toast} title="Expenses" add="Add expense" cols={[["Date","date"],["Head","head"],["Vendor","vendor"],["Amount","amount"],["Status","state",1]]} rows={D.EXPENSES} />, contractors: <Table toast={toast} title="Contractors & vendors" add="Add contractor" cols={[["Name","name"],["Work","work"],["Project","project"],["Contract","contract"],["Paid %","paid"],["Status","state",1]]} rows={D.CONTRACTORS} />, attendance: <Table toast={toast} title="Today's attendance" add="Mark attendance" cols={[["Employee","name"],["Check in","in"],["Check out","out"],["Status","state",1]]} rows={D.ATT_TODAY} />, leave: <Card title="Leave requests" sub="Approve or reject"><LeaveList /></Card>, documents: <Table toast={toast} title="Documents" add="Upload file" cols={[["File","name"],["Type","type"],["Date","date"]]} rows={D.DOCS} />, settings: <Settings toast={toast} />, leads: <Leads toast={toast} />, bookings: <Bookings toast={toast} />, payments: <Payments toast={toast} />, employees: <Employees toast={toast} />, salary: <Salary toast={toast} />, reports: <Reports role={role} toast={toast} /> }[view];
  }, [role, view, lang]);

  if (!R) return <div className="d-loading">Loading dashboard…</div>;

  return (
    <LangCtx.Provider value={lang}>
    <div className="d-app">
      <aside className={"d-side " + (open ? "open" : "")}>
        <Link href="/" className="d-brand"><img src="/logo.png" alt="" /><div><b>Bismillah Golden</b><span>Homes Limited</span></div></Link>
        <nav>{D.GROUPS.map((g) => { const ks = g.k.filter((k) => R.nav.includes(k)); return ks.length ? (<div className="grp" key={g.t}><p>{T(g.t)}</p>{ks.map((k) => (<button key={k} className={view === k ? "on" : ""} onClick={() => { setView(k); setOpen(false); }}><Ico n={D.NAV[k].icon} />{T(D.NAV[k].label)}</button>))}</div>) : null; })}</nav>
        <div className="d-demo"><b>{T("Demo mode")}</b><p>{T("All data shown here is sample data for presentation.")}</p></div>
      </aside>
      {open && <div className="d-scrim" onClick={() => setOpen(false)} />}
      <div className="d-main">
        <header className="d-top">
          <button className="d-burger" onClick={() => setOpen(true)} aria-label="Menu"><Ico n="menu" /></button>
          <div className="d-title"><h1>{T(D.NAV[view].label)}</h1><p>{T("Welcome back, ")}{R.name.split(" ")[0]} · {new Date().toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB", { weekday: "long", day: "numeric", month: "long" })}</p></div>
          <div className="d-search"><Ico n="search" s={16} /><input placeholder={T("Search anything…")} /></div>
          <div className="lt dash" data-lang={lang} role="group" aria-label="Language"><i className="lt-thumb" /><button type="button" className={lang === "en" ? "on" : ""} onClick={() => lang !== "en" && toggleLang()}>EN</button><button type="button" className={lang === "bn" ? "on" : ""} onClick={() => lang !== "bn" && toggleLang()}>বাং</button></div>
          <button className="d-icon" onClick={() => toast("3 new notifications (demo)")} aria-label="Notifications"><Ico n="bell" /><i /></button>
          <div className="d-user">
            <button onClick={() => setMenu((m) => !m)}><span className="av">{R.name.split(" ").map((n) => n[0]).join("")}</span><span className="nm"><b>{R.name}</b><small>{R.label}</small></span></button>
            {menu && (
              <div className="d-menu">
                <p>{T("Switch role (demo)")}</p>
                {Object.entries(D.ROLES).map(([k, v]) => <button key={k} className={k === role ? "on" : ""} onClick={() => switchRole(k)}>{v.label}{k === role && <Ico n="check" s={14} />}</button>)}
                <hr /><button onClick={logout}><Ico n="out" s={15} />{T("Log out")}</button>
              </div>
            )}
          </div>
        </header>
        <main className="d-content" key={role + view}>{content}</main>
      </div>
      {toastMsg && <div className="d-toast"><Ico n="check" s={15} />{toastMsg}</div>}
    </div>
    </LangCtx.Provider>
  );
}
