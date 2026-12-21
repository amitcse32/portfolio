"use client";

import { useState } from "react";

export function ContactForm({ email }: { email: string }) {
  const [opened, setOpened] = useState(false);

  if (!email) {
    return (
      <p className="setup">
        The contact form appears here once an email address is added in <code>src/data/site.ts</code>.
      </p>
    );
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `${data.get("need")}: enquiry from ${data.get("name")}`;
    const body = `${data.get("message")}\n\n${data.get("name")}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form className="form" onSubmit={submit}>
      <label>
        Your name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        What you need
        <select name="need" defaultValue="New web app">
          <option>New web app</option>
          <option>Improve an existing app</option>
          <option>Mobile app</option>
          <option>Backend or AWS</option>
          <option>Frontend lead</option>
          <option>Something else</option>
        </select>
      </label>
      <label>
        About the project
        <textarea name="message" rows={5} required />
      </label>
      <button className="button button-dark" type="submit">Write the email</button>
      <p className="form-note" role="status">
        {opened
          ? `Your email app should be open with the message ready to send. If it isn’t, write to ${email}.`
          : "This opens your email app with the message filled in."}
      </p>
    </form>
  );
}
