"use client";

import { useState } from "react";
import { CheckCircle } from "lucide-react";
import { business } from "@/lib/business";
import { getAttribution, pushLeadEvent } from "@/lib/attribution";

const ROLES = ["Builder", "Interior Designer", "Architect", "Developer", "Other"];

const EMPTY = {
  firstName: "",
  lastName: "",
  company: "",
  role: "",
  email: "",
  phone: "",
  projectLocation: "",
  timeline: "",
  message: "",
};

type Field = keyof typeof EMPTY;

const labelStyle: React.CSSProperties = {
  fontFamily: "var(--font-sans)",
  fontSize: "0.6rem",
  fontWeight: 500,
  letterSpacing: "0.2em",
  textTransform: "uppercase",
  color: "var(--brass)",
  display: "block",
  marginBottom: "0.4rem",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "transparent",
  border: "none",
  borderBottom: "1px solid rgba(255,255,255,0.2)",
  color: "white",
  fontFamily: "var(--font-sans)",
  fontWeight: 300,
  fontSize: "1rem",
  padding: "0.5rem 0",
  outline: "none",
};

/** Trade inquiry form. Posts to /api/lead with source: "builder". */
export default function BuilderInquiry() {
  const [data, setData] = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const set = (f: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setData((d) => ({ ...d, [f]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email);
    if (!data.firstName.trim() || !data.lastName.trim() || !data.company.trim() || !emailOk || !data.phone.trim()) {
      setError("Please fill in name, company, phone and a valid email.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source: "builder", attribution: getAttribution() }),
      });
      if (!res.ok) throw new Error("Server error");
      pushLeadEvent({ type: "builder", email: data.email, phone: data.phone });
      setSubmitted(true);
    } catch {
      setError(`We could not send your inquiry. Please call us at ${business.phoneDisplay} or try again.`);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div style={{ textAlign: "center", padding: "3rem 0" }}>
        <CheckCircle size={40} style={{ color: "var(--brass)", margin: "0 auto 1.25rem" }} />
        <p style={{ fontFamily: "var(--font-serif)", fontSize: "1.8rem", fontWeight: 300, color: "white", marginBottom: "0.75rem" }}>
          Thank you. We&apos;ll be in touch.
        </p>
        <a href={`mailto:${business.builderEmail}`} className="tcc-link tcc-link-light" style={{ fontFamily: "var(--font-sans)", fontSize: "0.9rem" }}>
          {business.builderEmail}
        </a>
      </div>
    );
  }

  const field = (f: Field, label: string, type = "text", required = false) => (
    <div>
      <label htmlFor={`trade-${f}`} style={labelStyle}>
        {label}
        {required && " *"}
      </label>
      <input id={`trade-${f}`} type={type} value={data[f]} onChange={set(f)} required={required} style={inputStyle} />
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: "1.75rem 2rem" }}>
        {field("firstName", "First name", "text", true)}
        {field("lastName", "Last name", "text", true)}
        {field("company", "Company", "text", true)}
        <div>
          <label htmlFor="trade-role" style={labelStyle}>Role</label>
          <select id="trade-role" value={data.role} onChange={set("role")} style={{ ...inputStyle, colorScheme: "dark" }}>
            <option value="">Select</option>
            {ROLES.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>
        {field("email", "Email", "email", true)}
        {field("phone", "Phone", "tel", true)}
        {field("projectLocation", "Project location")}
        {field("timeline", "Cabinet timeline (e.g. drywall date)")}
        <div className="sm:col-span-2">
          <label htmlFor="trade-message" style={labelStyle}>Project details</label>
          <textarea id="trade-message" rows={4} value={data.message} onChange={set("message")} style={{ ...inputStyle, resize: "vertical" }} />
        </div>
      </div>
      {error && (
        <p role="alert" style={{ fontFamily: "var(--font-sans)", fontSize: "0.85rem", color: "#E8A598", marginTop: "1.25rem" }}>
          {error}
        </p>
      )}
      <button type="submit" disabled={loading} className="tcc-btn tcc-btn-filled" style={{ marginTop: "2rem", cursor: loading ? "wait" : "pointer" }}>
        {loading ? "Sending..." : "Send Trade Inquiry"}
      </button>
    </form>
  );
}
