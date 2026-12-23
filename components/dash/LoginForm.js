"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ROLES } from "./data";

export default function LoginForm() {
  const router = useRouter();
  const [role, setRole] = useState("admin");
  const [email, setEmail] = useState(ROLES.admin.email);
  const [pw, setPw] = useState("demo123");
  const pick = (k) => { setRole(k); setEmail(ROLES[k].email); setPw("demo123"); };
  const submit = (e) => {
    e.preventDefault();
    const k = Object.keys(ROLES).find((x) => ROLES[x].email === email.trim().toLowerCase()) || role;
    sessionStorage.setItem("bgh_role", k);
    router.push("/dashboard");
  };
  return (
    <div className="d-login">
      <div className="dl-art">
        <Link href="/" className="br"><img src="/logo.png" alt="" />Bismillah Golden Homes</Link>
        <div><h2>Run your whole real-estate business from one place.</h2><p>Projects, sales pipeline, bookings, collections, employees and payroll — one clean dashboard for every team.</p></div>
        <small>© Bismillah Golden Homes Limited · Demo environment</small>
      </div>
      <div className="dl-form">
        <form className="dl-box" onSubmit={submit}>
          <h1>Welcome back</h1>
          <p>Choose a role to explore the demo. No real account needed.</p>
          <div className="dl-roles">{Object.entries(ROLES).map(([k, v]) => (
            <button type="button" key={k} className={k === role ? "on" : ""} onClick={() => pick(k)}><b>{v.label}</b><span>{v.desc}</span></button>
          ))}</div>
          <label>Email</label><input className="d-input" value={email} onChange={(e) => setEmail(e.target.value)} />
          <label>Password</label><input className="d-input" type="password" value={pw} onChange={(e) => setPw(e.target.value)} />
          <button className="d-btn" type="submit">Sign in to dashboard</button>
          <p className="dl-note">Demo password: <b>demo123</b> · <Link href="/">Back to website</Link></p>
        </form>
      </div>
    </div>
  );
}
