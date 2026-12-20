"use client";
import React, { useState } from "react";

const ContactForm = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [note, setNote] = useState("");

  const update = (field: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((prev) => ({ ...prev, [field]: event.target.value }));

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setNote(data.error ?? "Could not send the message. Try again later.");
        return;
      }
      setStatus("done");
      setNote("Thank you. We received your message and will reply soon.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
      setNote("Could not send the message. Check your connection.");
    }
  };

  return (
    <form className="contact-form d-flex flex-column gap-3" onSubmit={submit}>
      <div className="row g-3">
        <div className="col-md-6">
          <input type="text" placeholder="Full name" aria-label="Full name" required value={form.name} onChange={update("name")} />
        </div>
        <div className="col-md-6">
          <input type="email" placeholder="Email address" aria-label="Email address" required value={form.email} onChange={update("email")} />
        </div>
      </div>
      <input type="text" placeholder="Subject" aria-label="Subject" value={form.subject} onChange={update("subject")} />
      <textarea rows={5} placeholder="Your message" aria-label="Your message" required value={form.message} onChange={update("message")}></textarea>
      <button type="submit" className="btn btn-secondary fw-semibold align-self-start" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send Message"} <i className="ph ph-arrow-right"></i>
      </button>
      {status !== "idle" && status !== "sending" && (
        <p className={`s-text mb-0 ${status === "done" ? "text-success" : "text-danger"}`} role="status">
          {note}
        </p>
      )}
    </form>
  );
};

export default ContactForm;
