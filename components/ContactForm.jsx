import axios from "axios";
import { useRef, useState } from "react";
import { submitContact } from "../lib/contactRequest.mjs";

const endpoint = "https://glacial-falls-36910.herokuapp.com/portfolio-contact";

export default function ContactForm() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const requestController = useRef(null);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !message) {
      setError("Please complete all fields.");
      return;
    }

    const controller = new AbortController();
    requestController.current = controller;
    setError("");
    setStatus("sending");
    const result = await submitContact(axios.post, endpoint, { name, email, message }, controller.signal);
    if (requestController.current !== controller) return;
    requestController.current = null;

    if (result === "sent") {
      form.reset();
      setStatus("sent");
    } else if (result === "failed") {
      setError("The message could not be sent. Please use the email link beside this form.");
      setStatus("idle");
    }
  }

  function cancelRequest() {
    requestController.current?.abort();
    requestController.current = null;
    setStatus("idle");
  }

  return (
    <div className="contact-form-wrap">
      {status === "sent" ? (
        <div className="form-success" role="status">
          <span className="success-icon" aria-hidden="true">✓</span>
          <h3>Thank you for reaching out.</h3>
          <p>Your message was sent. I&apos;ll get back to you soon.</p>
          <button className="text-link" type="button" onClick={() => setStatus("idle")}>Send another message ↗</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <h3>Send a message</h3>
          <p className="form-intro">I&apos;d love to hear what you&apos;re working on.</p>
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="name">Your name</label>
              <input id="name" name="name" type="text" autoComplete="name" required disabled={status === "sending"} placeholder="Name" />
            </div>
            <div className="form-field">
              <label htmlFor="email">Email address</label>
              <input id="email" name="email" type="email" autoComplete="email" required disabled={status === "sending"} placeholder="you@example.com" />
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="message">Your message</label>
            <textarea id="message" name="message" rows="5" required disabled={status === "sending"} placeholder="Tell me about your idea..." />
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="form-actions">
            <button className="button button-primary" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Send message"} <span aria-hidden="true">↗</span>
            </button>
            {status === "sending" && <button className="text-link" type="button" onClick={cancelRequest}>Cancel</button>}
          </div>
        </form>
      )}
    </div>
  );
}
