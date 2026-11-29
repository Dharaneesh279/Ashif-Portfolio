import { useState } from "react";
import "./contactReveal.css";
import { openGmailCompose } from "./composeLinks";

const DEFAULT_TO_EMAIL = "ashifn019@gmail.com";
const TO_EMAIL =
  (import.meta.env.VITE_CONTACT_ACCESS_KEY || "").trim() || DEFAULT_TO_EMAIL;

const INDENT = "    ";
const indent = (text) =>
  text
    .split(/\r?\n/)
    .map((line) => INDENT + line)
    .join("\n");

export default function ContactReveal() {
  const [status, setStatus] = useState({ type: "idle", url: "" }); 

  const onSubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const name = data.name.trim();
    const { result, url } = openGmailCompose({
      to: TO_EMAIL,
      subject: `Project enquiry from ${name}`,
      body:
        `My name is ${name}\n` +
        ` Email : ${data.email.trim()}\n\n` +
        `Hello Ashif,\n` +
        indent(data.message.trim()),
    });
    setStatus({ type: result, url: url || "" });
  };

  return (
    <section className="contact-reveal" aria-label="Send me a message">
      <div className="contact-reveal__inner">
        <div className="contact-reveal__intro">
          <p className="contact-reveal__eyebrow">Contact</p>
          <h2 className="contact-reveal__title">Got a project in mind?</h2>
          <p className="contact-reveal__text">
            Tell me a little about it and I'll get back to you.
          </p>
        </div>

        <form className="contact-form" onSubmit={onSubmit}>
          <label className="sr-only" htmlFor="cr-name">Your name</label>
          <input
            id="cr-name"
            className="contact-field"
            name="name"
            type="text"
            placeholder="Your name"
            autoComplete="name"
            required
          />

          <label className="sr-only" htmlFor="cr-email">Your email</label>
          <input
            id="cr-email"
            className="contact-field"
            name="email"
            type="email"
            placeholder="Your email"
            autoComplete="email"
            required
          />

          <label className="sr-only" htmlFor="cr-message">Your message</label>
          <textarea
            id="cr-message"
            className="contact-field contact-field--area"
            name="message"
            rows={4}
            placeholder="Tell me about your project"
            required
          />

          <button className="contact-send" type="submit">
            Send Mail
          </button>

          <p className="contact-status" role="status" aria-live="polite">
            {status.type === "blocked" && (
              <>
                Your browser blocked the new tab.{" "}
                <a href={status.url} target="_blank" rel="noopener noreferrer">
                  Open Gmail
                </a>
              </>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}