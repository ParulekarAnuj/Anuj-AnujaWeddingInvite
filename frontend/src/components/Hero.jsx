import React from "react";
import { Countdown } from "./Countdown";
import { OrnamentDivider } from "./OrnamentDivider";
import { Ganesha } from "./Ganesha";
import { FloralGarland } from "./FloralGarland";
import { WEDDING, downloadIcs } from "../lib/wedding";
import { toast } from "sonner";

export const Hero = () => {
  const handleAddCalendar = () => {
    downloadIcs();
    toast.success("Saved to your calendar", {
      description: "We can't wait to see you there."
    });
  };

  return (
    <section
      data-testid="hero-section"
      className="relative min-h-screen w-full overflow-hidden hero-bg"
    >
      {/* Top saree-border stripe */}
      <div className="saree-border absolute top-0 left-0" aria-hidden="true" />
      <div className="saree-border absolute bottom-0 left-0" aria-hidden="true" />

      {/* Hanging floral garlands from top corners */}
      <FloralGarland side="left" />
      <FloralGarland side="right" />

      {/* Subtle peacock/mandala corner accents */}
      <div
        aria-hidden="true"
        className="peacock-corner pointer-events-none absolute -bottom-32 -right-32 w-[460px] h-[460px] rotate-180 opacity-70"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10 pt-16 md:pt-20 pb-24 flex flex-col items-center text-center">
        {/* Shri Ganesha invocation */}
        <Ganesha size={78} data-testid="ganesha-symbol" />

        <p className="mt-8 font-script text-3xl md:text-4xl text-[#611116]">
          Together with their families
        </p>

        <div className="mt-8">
          <OrnamentDivider />
        </div>

        <h1
          data-testid="couple-names"
          className="mt-10 font-heading text-[13vw] md:text-[9rem] leading-[0.9] text-[#2C1E16]"
        >
          Anuj
          <span className="mx-4 md:mx-6 text-[#C5A059] font-script align-middle text-[10vw] md:text-8xl inline-block -translate-y-2 md:-translate-y-4">
            &amp;
          </span>
          Anuja
        </h1>

        <p className="mt-10 tracking-[0.5em] uppercase text-xs md:text-sm text-[#5C4B41]">
          Are getting married
        </p>

        <p
          data-testid="wedding-date"
          className="mt-6 font-heading text-2xl md:text-3xl text-[#611116]"
        >
          Monday &amp; Tuesday &nbsp;·&nbsp; 14 &amp; 15 December 2026
        </p>

        <p className="mt-2 text-sm md:text-base text-[#5C4B41]">
          {WEDDING.venue.name}, {WEDDING.venue.city}
        </p>

        <div className="mt-16 w-full">
          <Countdown target={WEDDING.date} />
        </div>

        <button
          data-testid="hero-add-calendar-btn"
          onClick={handleAddCalendar}
          className="mt-14 inline-flex items-center gap-3 bg-[#611116] hover:bg-[#4A0D11] text-[#FFFBF2] uppercase tracking-[0.35em] text-[11px] md:text-xs px-10 py-4 rounded-sm border border-[#611116]"
        >
          <span>Save the Date</span>
          <span aria-hidden="true">↓</span>
        </button>

        <p className="mt-6 text-xs uppercase tracking-[0.3em] text-[#5C4B41]/70">
          A humble invitation to Family &amp; Friends
        </p>
      </div>
    </section>
  );
};

export default Hero;
