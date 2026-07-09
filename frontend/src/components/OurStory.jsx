import React from "react";
import { OrnamentDivider } from "./OrnamentDivider";

// Illustrated Indian wedding couple — bride in saree, groom in sherwani.
const COUPLE_ILLUSTRATION = "/generated/couple.jpg";

export const OurStory = () => {
  return (
    <section
      data-testid="our-story-section"
      className="relative w-full story-bg py-24 md:py-32 overflow-hidden"
    >
      {/* Soft floral corner accents — subtle */}
      <div aria-hidden="true" className="story-corner story-corner-tl" />
      <div aria-hidden="true" className="story-corner story-corner-br" />

      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <div className="text-center">
          <p className="font-script text-3xl text-[#611116]">Our Story</p>
          <div className="mt-6">
            <OrnamentDivider />
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-5 gap-12 md:gap-16 items-center">
          <div className="md:col-span-2 order-2 md:order-1">
            <div className="relative border border-[#C5A059]/50 p-3 bg-[#FFFBF2]">
              <img
                data-testid="couple-illustration"
                src={COUPLE_ILLUSTRATION}
                alt="Illustration of Indian bride in saree and groom in sherwani"
                className="w-full h-[440px] md:h-[520px] object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-3 border border-[#C5A059]/30" />
            </div>
          </div>

          <div className="md:col-span-3 order-1 md:order-2">
            <h2 className="font-heading text-4xl md:text-5xl text-[#2C1E16] leading-tight">
              From two families,<br />
              <span className="text-[#611116]">one lifetime of memories.</span>
            </h2>

            <p className="mt-8 text-[#5C4B41] leading-relaxed max-w-xl">
              What began as chance meetings over chai and Kolhapuri evenings has grown into
              a promise for a lifetime. With the blessings of Anuj &amp; Anuja&rsquo;s families,
              we are delighted to invite you to be a part of every ritual, every laugh,
              and every quiet moment that will make this a day we all remember.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-4 md:gap-6 max-w-lg">
              <div className="border-t border-[#C5A059]/60 pt-4">
                <p className="font-heading text-2xl text-[#611116]">5</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-[#5C4B41]">Ceremonies</p>
              </div>
              <div className="border-t border-[#C5A059]/60 pt-4">
                <p className="font-heading text-2xl text-[#611116]">2</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-[#5C4B41]">Days</p>
              </div>
              <div className="border-t border-[#C5A059]/60 pt-4">
                <p className="font-heading text-2xl text-[#611116]">&infin;</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-[#5C4B41]">Blessings</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
