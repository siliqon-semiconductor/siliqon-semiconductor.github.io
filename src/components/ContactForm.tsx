"use client";
import { useState } from "react";
import { products } from "@/data/site";

/** Static site: the form prepares an email in the visitor's mail app, addressed to Siliqon. */
export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState("");

  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = `Enquiry: ${d.get("topic")} — ${d.get("company") || d.get("name")}`;
    const body = `Name: ${d.get("name")}\nCompany: ${d.get("company")}\nEmail: ${d.get("email")}\nInterest: ${d.get("topic")}\n\n${d.get("message")}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus(`Your email application will open with this message addressed to ${email}.`);
  }

  return (
    <form className="form" onSubmit={send}>
      <div className="form-row">
        <div className="field"><label htmlFor="name">Name</label><input id="name" name="name" required autoComplete="name" /></div>
        <div className="field"><label htmlFor="company">Company</label><input id="company" name="company" autoComplete="organization" /></div>
      </div>
      <div className="form-row">
        <div className="field"><label htmlFor="email">Work email</label><input id="email" name="email" type="email" required autoComplete="email" /></div>
        <div className="field">
          <label htmlFor="topic">Interested in</label>
          <select id="topic" name="topic" defaultValue={products[0].name}>
            {products.map((p) => <option key={p.slug}>{p.name}</option>)}
            <option>Custom silicon</option>
            <option>Partnership</option>
            <option>Something else</option>
          </select>
        </div>
      </div>
      <div className="field"><label htmlFor="message">Message</label><textarea id="message" name="message" required /></div>
      <div><button className="btn btn-primary" type="submit">Prepare email</button></div>
      <p className="status" role="status">{status}</p>
    </form>
  );
}
