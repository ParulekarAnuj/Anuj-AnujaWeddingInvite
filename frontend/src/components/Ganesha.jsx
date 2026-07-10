import React from "react";

// User-provided ornate Ganesha with background removed (transparent PNG).
// Rendered directly on the invite's ivory background — no frame, no blend
// modes — so it displays reliably on all devices.
const GANESHA_IMG = "/generated/ganesha_transparent.png";

export const Ganesha = ({ className = "", size = 120 }) => {
  return (
    <div
      data-testid="ganesha-symbol"
      className={`flex flex-col items-center ${className}`}
    >
      <img
        src={GANESHA_IMG}
        alt="Shri Ganesha"
        draggable={false}
        loading="eager"
        decoding="async"
        style={{ width: size, height: "auto" }}
        className="block select-none pointer-events-none"
      />
      <p className="mt-2 font-heading tracking-[0.35em] text-[10px] md:text-[11px] text-[#611116]">
        ॥ श्री गणेशाय नमः ॥
      </p>
    </div>
  );
};

export default Ganesha;
