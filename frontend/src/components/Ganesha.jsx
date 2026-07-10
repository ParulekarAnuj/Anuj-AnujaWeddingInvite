import React from "react";

// User-provided ornate Ganesha reference, displayed as a small self-contained
// emblem/logo. Uses local static image (mobile-safe) and simple CSS —
// no mix-blend-mode, no image overflow tricks. Renders reliably on all devices.
const GANESHA_IMG = "/generated/ganesha.png";

export const Ganesha = ({ className = "", size = 96 }) => {
  return (
    <div
      data-testid="ganesha-symbol"
      className={`flex flex-col items-center ${className}`}
    >
      <div
        className="relative overflow-hidden rounded-md ring-1 ring-[#C5A059]/60 bg-[#FFFBF2]"
        style={{
          width: size,
          height: Math.round(size * 1.35),
          boxShadow:
            "0 0 0 3px #FFFBF2, 0 0 0 4px rgba(197,160,89,0.55), 0 6px 18px rgba(97,17,22,0.08)"
        }}
      >
        <img
          src={GANESHA_IMG}
          alt="Shri Ganesha"
          draggable={false}
          loading="eager"
          decoding="async"
          className="block w-full h-full object-cover select-none pointer-events-none"
        />
      </div>
      <p className="mt-3 font-heading tracking-[0.35em] text-[10px] md:text-[11px] text-[#611116]">
        ॥ श्री गणेशाय नमः ॥
      </p>
    </div>
  );
};

export default Ganesha;
