"use client";
import React, { useState } from "react";

const NewsletterForm = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/newsletter/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "Could not subscribe. Try again later.");
        return;
      }
      setStatus("done");
      setMessage("You are subscribed. Check your inbox for updates.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Could not subscribe. Check your connection.");
    }
  };

  return (
    <div>
      <form onSubmit={submit}>
        <input type="email" required placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email address" />
        <button type="submit" aria-label="Subscribe" disabled={status === "sending"}>
          <i className="ph ph-paper-plane-right fs-4"></i>
        </button>
      </form>
      {status !== "idle" && status !== "sending" && (
        <p className={`s-text mt-2 mb-0 ${status === "done" ? "text-success" : "text-danger"}`} role="status">
          {message}
        </p>
      )}
    </div>
  );
};

export default NewsletterForm;
