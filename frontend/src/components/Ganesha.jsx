import React from "react";

// User-provided ornate Ganesha reference presented as a small logo/emblem inside
// a circular gold-bordered medallion at the top of the invitation.
const GANESHA_IMG =
  "https://customer-assets.emergentagent.com/job_megh-malhar-wedding/artifacts/gnyw7nd3_image.png";

export const Ganesha = ({ className = "", size = 96 }) => {
  return (
    <div
      data-testid="ganesha-symbol"
      className={`flex flex-col items-center ${className}`}
    >
      <div
        className="relative rounded-full flex items-center justify-center overflow-hidden ring-1 ring-[#C5A059]/60"
        style={{
          width: size,
          height: size,
          background:
            "radial-gradient(circle at 50% 45%, #FFFBF2 0%, #F6E7C7 70%, #E4C97F 100%)",
          boxShadow:
            "0 0 0 6px #FFFBF2, 0 0 0 7px rgba(197,160,89,0.7), 0 0 22px rgba(97,17,22,0.08)"
        }}
      >
        <img
          src={GANESHA_IMG}
          alt="Shri Ganesha"
          draggable={false}
          className="select-none pointer-events-none"
          style={{
            width: size * 1.35,
            height: "auto",
            maxWidth: "none",
            objectFit: "cover",
            mixBlendMode: "multiply",
            transform: "translateY(4%)",
            filter: "contrast(1.02) saturate(1.05)"
          }}
        />
      </div>
      <p className="mt-3 font-heading tracking-[0.35em] text-[10px] md:text-[11px] text-[#611116]">
        ॥ श्री गणेशाय नमः ॥
      </p>
    </div>
  );
};

export default Ganesha;
