import React from "react";
import { OrnamentDivider } from "./OrnamentDivider";

export const Footer = () => {
  return (
    <footer
      data-testid="footer"
      className="relative w-full bg-[#611116] text-[#FFFBF2] py-20"
    >
      <div className="mx-auto max-w-4xl px-6 md:px-10 text-center">
        <p className="font-script text-4xl text-[#C5A059]">Anuj &amp; Anuja</p>
        <p className="mt-4 font-heading tracking-[0.4em] uppercase text-xs text-[#FDF8ED]/80">
          15 · 12 · 2026 · Kolhapur
        </p>
        <div className="mt-8 opacity-70">
          <OrnamentDivider />
        </div>
        <p className="mt-8 text-sm max-w-xl mx-auto text-[#FDF8ED]/70 leading-relaxed">
          &ldquo;May the road rise up to meet you. May you always walk together,
          hand in hand, blessed by every prayer that has ever been whispered for you.&rdquo;
        </p>
        <p className="mt-10 text-[10px] tracking-[0.3em] uppercase text-[#FDF8ED]/50">
          Made with love · For Family &amp; Friends
        </p>
      </div>
    </footer>
  );
};

export default Footer;
