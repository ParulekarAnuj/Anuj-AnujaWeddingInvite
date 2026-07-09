import React, { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { OrnamentDivider } from "./OrnamentDivider";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const inputBase =
  "w-full bg-transparent border-0 border-b border-[#C5A059]/50 rounded-none px-1 py-3 text-[#2C1E16] placeholder:text-[#5C4B41]/50 focus:outline-none focus:border-[#611116] transition-colors";

export const RSVP = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    guests: 1,
    attending: "yes",
    message: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      toast.error("Please fill your name and email");
      return;
    }
    setSubmitting(true);
    try {
      await axios.post(`${API}/rsvp`, {
        name: form.name.trim(),
        email: form.email.trim(),
        guests: Number(form.guests),
        attending: form.attending,
        message: form.message.trim()
      });
      setDone(true);
      toast.success("Your RSVP is received", {
        description:
          form.attending === "yes"
            ? "We are honoured — see you at Kolhapur!"
            : "Thank you for letting us know. You'll be missed."
      });
    } catch (err) {
      const msg =
        err?.response?.data?.detail?.[0]?.msg ||
        err?.response?.data?.detail ||
        "Something went wrong. Please try again.";
      toast.error(typeof msg === "string" ? msg : "Please check the form");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      data-testid="rsvp-section"
      className="relative w-full bg-[#FDF8ED] py-24 md:py-32 overflow-hidden"
    >
      <div className="saree-border absolute top-0 left-0" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="peacock-corner pointer-events-none absolute -bottom-24 -left-24 w-[360px] h-[360px] opacity-60"
      />
      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <div className="text-center">
          <p className="font-script text-3xl text-[#611116]">Your presence, our joy</p>
          <h2 className="mt-3 font-heading text-4xl md:text-5xl text-[#2C1E16]">Kindly RSVP</h2>
          <div className="mt-6">
            <OrnamentDivider />
          </div>
          <p className="mt-8 text-[#5C4B41] max-w-xl mx-auto leading-relaxed">
            Please respond by <span className="text-[#611116]">30 November 2026</span> so we can
            prepare your welcome the Kolhapuri way.
          </p>
        </div>

        {done ? (
          <div
            data-testid="rsvp-success"
            className="mt-16 border border-[#C5A059]/60 p-10 text-center bg-[#FFFBF2]"
          >
            <p className="font-script text-4xl text-[#611116]">Thank you, {form.name.split(" ")[0]}!</p>
            <p className="mt-4 text-[#5C4B41]">
              Your response has been recorded. We can&rsquo;t wait to celebrate together.
            </p>
            <button
              data-testid="rsvp-reset-btn"
              onClick={() => {
                setDone(false);
                setForm({ name: "", email: "", guests: 1, attending: "yes", message: "" });
              }}
              className="mt-8 text-xs uppercase tracking-[0.35em] text-[#611116] border-b border-[#611116] pb-1"
            >
              Submit another response
            </button>
          </div>
        ) : (
          <form
            data-testid="rsvp-form"
            onSubmit={onSubmit}
            className="mt-16 border border-[#C5A059]/50 bg-[#FFFBF2] p-8 md:p-12 space-y-10"
          >
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className="text-[10px] uppercase tracking-[0.35em] text-[#5C4B41]">Full Name</label>
                <input
                  data-testid="rsvp-name-input"
                  type="text"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="Your name"
                  className={`${inputBase} mt-2`}
                  required
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-[0.35em] text-[#5C4B41]">Email</label>
                <input
                  data-testid="rsvp-email-input"
                  type="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="you@example.com"
                  className={`${inputBase} mt-2`}
                  required
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className="text-[10px] uppercase tracking-[0.35em] text-[#5C4B41]">
                  Number of Guests
                </label>
                <select
                  data-testid="rsvp-guests-select"
                  value={form.guests}
                  onChange={(e) => update("guests", e.target.value)}
                  className={`${inputBase} mt-2 appearance-none`}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "guest" : "guests"}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-[0.35em] text-[#5C4B41]">
                  Will you attend?
                </label>
                <div className="mt-4 flex items-center gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      data-testid="rsvp-attending-yes"
                      type="radio"
                      name="attending"
                      value="yes"
                      checked={form.attending === "yes"}
                      onChange={() => update("attending", "yes")}
                      className="accent-[#611116]"
                    />
                    <span className="text-sm text-[#2C1E16]">Joyfully accept</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      data-testid="rsvp-attending-no"
                      type="radio"
                      name="attending"
                      value="no"
                      checked={form.attending === "no"}
                      onChange={() => update("attending", "no")}
                      className="accent-[#611116]"
                    />
                    <span className="text-sm text-[#2C1E16]">Regretfully decline</span>
                  </label>
                </div>
              </div>
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-[0.35em] text-[#5C4B41]">
                A note for the couple <span className="normal-case tracking-normal text-[#5C4B41]/60">(optional)</span>
              </label>
              <textarea
                data-testid="rsvp-message-input"
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
                placeholder="Blessings, wishes, or a memory..."
                rows={4}
                className={`${inputBase} mt-2 resize-none`}
              />
            </div>

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pt-2">
              <p className="text-xs text-[#5C4B41]/70">
                Anuj &amp; Anuja will personally read every message.
              </p>
              <button
                data-testid="rsvp-submit-btn"
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-3 bg-[#611116] hover:bg-[#4A0D11] text-[#FFFBF2] uppercase tracking-[0.35em] text-[11px] md:text-xs px-10 py-4 rounded-sm disabled:opacity-60"
              >
                {submitting ? "Sending..." : "Send RSVP"}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};

export default RSVP;
