import { useState, type FormEvent } from "react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { site } from "../siteConfig";

// To receive inquiries by email automatically, create a free form at
// https://formspree.io and paste its URL here, e.g. "https://formspree.io/f/xxxxxxx"
const FORM_ENDPOINT = "";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

const levels = ["Pre-Primary", "Lower Primary", "Upper Primary", "Junior High"];

export default function Inquiry() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    // No endpoint set: open the visitor's email app with the message filled in
    if (!FORM_ENDPOINT) {
      const body = [
        `Parent/guardian: ${data.name}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone || "-"}`,
        `Child's name: ${data.child || "-"}`,
        `Level: ${data.level}`,
        "",
        data.message,
      ].join("\n");
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        "Inquiry: " + data.level
      )}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <PageHero
        light="Send an"
        bold="Inquiry"
        image="/photos/8.jpg"
        text="Tell us about your child and we will get back to you."
      />

      <section className="inq">
        <Reveal variant="left">
          <form className="inq__form" onSubmit={onSubmit}>
            <div className="field">
              <label htmlFor="name">Your name *</label>
              <input id="name" name="name" required placeholder="Parent / guardian" />
            </div>
            <div className="field">
              <label htmlFor="email">Email *</label>
              <input id="email" name="email" type="email" required placeholder="you@example.com" />
            </div>
            <div className="field">
              <label htmlFor="phone">Phone</label>
              <input id="phone" name="phone" type="tel" placeholder="+254 ..." />
            </div>
            <div className="field">
              <label htmlFor="child">Child’s name</label>
              <input id="child" name="child" placeholder="Optional" />
            </div>
            <div className="field field--full">
              <label htmlFor="level">Level of interest *</label>
              <select id="level" name="level" required defaultValue="">
                <option value="" disabled>
                  Choose a level
                </option>
                {levels.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>
            <div className="field field--full">
              <label htmlFor="message">Your message *</label>
              <textarea id="message" name="message" required placeholder="How can we help?" />
            </div>

            <div className="field--full">
              <button className="cta" type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending..." : "Send inquiry"}
              </button>
            </div>

            {status === "sent" && (
              <p className="inq__note inq__note--ok">
                Thank you! Your inquiry has been sent. We will be in touch soon.
              </p>
            )}
            {status === "mailto" && (
              <p className="inq__note inq__note--ok">
                Your email app should now open with your message ready. Press
                send there to complete your inquiry.
              </p>
            )}
            {status === "error" && (
              <p className="inq__note inq__note--err">
                Something went wrong. Please try again or contact us directly.
              </p>
            )}
          </form>
        </Reveal>

        <Reveal variant="right" delay={150}>
          <aside id="contact" className="inq__info">
            <h3>Contact us</h3>
            <ul>
              <li>
                <strong>Phone</strong>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
              </li>
              <li>
                <strong>Email</strong>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <strong>Address</strong>
                {site.address}
              </li>
              <li>
                <strong>Office hours</strong>
                {site.hours}
              </li>
            </ul>
          </aside>
        </Reveal>
      </section>
    </>
  );
}