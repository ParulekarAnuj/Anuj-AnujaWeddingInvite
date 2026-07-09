import React from "react";
import { WEDDING } from "../lib/wedding";
import { OrnamentDivider } from "./OrnamentDivider";

export const Schedule = () => {
  return (
    <section
      data-testid="schedule-section"
      className="relative w-full bg-[#FDF8ED] py-24 md:py-32"
    >
      <div className="mx-auto max-w-4xl px-6 md:px-10">
        <div className="text-center">
          <p className="font-script text-3xl text-[#611116]">The Celebrations</p>
          <h2 className="mt-3 font-heading text-4xl md:text-5xl text-[#2C1E16]">Event Schedule</h2>
          <div className="mt-6">
            <OrnamentDivider />
          </div>
        </div>

        <ol className="relative mt-20 border-l border-[#C5A059]/50 pl-8 md:pl-14 ml-4">
          {WEDDING.events.map((ev, i) => (
            <li
              key={ev.name}
              data-testid={`event-${ev.name.toLowerCase()}`}
              className="relative mb-14 last:mb-0"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[42px] md:-left-[62px] top-1 flex h-8 w-8 items-center justify-center rounded-full border border-[#C5A059] bg-[#FFFBF2] font-heading text-sm text-[#611116]"
              >
                {i + 1}
              </span>
              <div className="border border-[#C5A059]/40 bg-[#FFFBF2] p-6 md:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-heading text-2xl md:text-3xl text-[#611116]">{ev.name}</h3>
                  <p className="text-xs uppercase tracking-[0.3em] text-[#5C4B41]">
                    {ev.date} · {ev.time}
                  </p>
                </div>
                <p className="mt-4 text-[#5C4B41] leading-relaxed">{ev.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Schedule;
