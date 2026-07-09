import React from "react";
import { WEDDING } from "../lib/wedding";
import { OrnamentDivider } from "./OrnamentDivider";

const DayHeader = ({ label, date, subtitle }) => (
  <div className="flex flex-col items-center text-center mb-14">
    <span className="font-script text-3xl text-[#611116]">{subtitle}</span>
    <div className="mt-3 flex items-baseline gap-4">
      <span className="font-heading text-5xl md:text-6xl text-[#2C1E16]">{label}</span>
      <span className="text-xs uppercase tracking-[0.4em] text-[#5C4B41]">{date}</span>
    </div>
    <div className="mt-6 w-24 h-px bg-[#C5A059]" />
  </div>
);

const EventCard = ({ ev, i }) => (
  <li
    data-testid={`event-${ev.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`}
    className="relative mb-10 last:mb-0"
  >
    <span
      aria-hidden="true"
      className="absolute -left-[42px] md:-left-[62px] top-1 flex h-8 w-8 items-center justify-center rounded-full border border-[#C5A059] bg-[#FFFBF2] font-heading text-sm text-[#611116]"
    >
      {i + 1}
    </span>
    <div className="border border-[#C5A059]/40 bg-[#FFFBF2] p-6 md:p-8 relative">
      <span className="pointer-events-none absolute inset-2 border border-[#C5A059]/20" />
      <div className="relative flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="font-heading text-2xl md:text-3xl text-[#611116]">{ev.name}</h3>
        <p className="text-xs uppercase tracking-[0.3em] text-[#5C4B41]">
          {ev.time}
        </p>
      </div>
      <p className="relative mt-4 text-[#5C4B41] leading-relaxed">{ev.note}</p>
    </div>
  </li>
);

export const Schedule = () => {
  const day1 = WEDDING.events.filter((e) => e.day === "Day 1");
  const day2 = WEDDING.events.filter((e) => e.day === "Day 2");

  return (
    <section
      data-testid="schedule-section"
      className="relative w-full bg-[#FDF8ED] py-24 md:py-32 overflow-hidden"
    >
      <div className="saree-border absolute top-0 left-0" aria-hidden="true" />
      <div className="saree-border absolute bottom-0 left-0" aria-hidden="true" />
      <div className="mx-auto max-w-4xl px-6 md:px-10">
        <div className="text-center">
          <p className="font-script text-3xl text-[#611116]">The Celebrations</p>
          <h2 className="mt-3 font-heading text-4xl md:text-5xl text-[#2C1E16]">Two Days of Joy</h2>
          <div className="mt-6">
            <OrnamentDivider />
          </div>
        </div>

        {/* Day 1 */}
        <div className="mt-20">
          <DayHeader label="Day One" date="14 December 2026" subtitle="Haldi &amp; Sangeet" />
          <ol className="relative border-l border-[#C5A059]/50 pl-8 md:pl-14 ml-4">
            {day1.map((ev, i) => (
              <EventCard key={ev.name} ev={ev} i={i} />
            ))}
          </ol>
        </div>

        {/* Day 2 */}
        <div className="mt-24">
          <DayHeader label="Day Two" date="15 December 2026" subtitle="Vidhi, Muhurtam &amp; Reception" />
          <ol className="relative border-l border-[#C5A059]/50 pl-8 md:pl-14 ml-4">
            {day2.map((ev, i) => (
              <EventCard key={ev.name} ev={ev} i={i} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Schedule;
