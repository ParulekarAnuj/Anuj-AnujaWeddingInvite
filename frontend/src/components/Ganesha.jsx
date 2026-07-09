import React from "react";

// Traditional Ganesha symbol used at the top of Maharashtrian wedding invitations.
// A stylized silhouette in gold + the invocation "॥ श्री गणेशाय नमः ॥" below.
export const Ganesha = ({ className = "", size = 90 }) => {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        aria-label="Shri Ganesha"
        role="img"
      >
        <defs>
          <radialGradient id="ganeshaGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E8C978" />
            <stop offset="60%" stopColor="#C5A059" />
            <stop offset="100%" stopColor="#8A6A2E" />
          </radialGradient>
        </defs>

        {/* Outer aura */}
        <circle cx="50" cy="52" r="46" stroke="#C5A059" strokeWidth="0.6" opacity="0.5" />
        <circle cx="50" cy="52" r="40" stroke="#C5A059" strokeWidth="0.4" strokeDasharray="1 3" opacity="0.6" />

        {/* Crown */}
        <path
          d="M50 12 L44 22 L38 18 L40 26 L34 24 L38 30 M50 12 L56 22 L62 18 L60 26 L66 24 L62 30"
          stroke="url(#ganeshaGlow)"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="50" cy="14" r="1.5" fill="url(#ganeshaGlow)" />

        {/* Head */}
        <ellipse cx="50" cy="40" rx="14" ry="12" fill="url(#ganeshaGlow)" opacity="0.95" />

        {/* Ears */}
        <path d="M36 40 C 28 38 26 46 30 50 C 32 52 34 51 36 48 Z" fill="url(#ganeshaGlow)" />
        <path d="M64 40 C 72 38 74 46 70 50 C 68 52 66 51 64 48 Z" fill="url(#ganeshaGlow)" />

        {/* Trunk (curling to one side) */}
        <path
          d="M50 48 C 50 56 46 60 44 64 C 42 68 46 72 50 70 C 54 68 52 62 54 60"
          stroke="url(#ganeshaGlow)"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />

        {/* Tusks */}
        <path d="M44 48 L42 55" stroke="#FDF8ED" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M56 48 L58 55" stroke="#FDF8ED" strokeWidth="1.4" strokeLinecap="round" />

        {/* Eyes */}
        <circle cx="44" cy="38" r="1.2" fill="#611116" />
        <circle cx="56" cy="38" r="1.2" fill="#611116" />

        {/* Tilak on forehead */}
        <path d="M50 26 L50 34" stroke="#611116" strokeWidth="1" strokeLinecap="round" />
        <circle cx="50" cy="24" r="1" fill="#611116" />

        {/* Body / seated posture (lotus base hint) */}
        <path
          d="M32 76 C 40 66 60 66 68 76"
          stroke="url(#ganeshaGlow)"
          strokeWidth="1.2"
          fill="none"
        />
        <path d="M30 82 Q 50 90 70 82" stroke="#C5A059" strokeWidth="0.8" fill="none" />
        <path d="M28 86 Q 50 94 72 86" stroke="#C5A059" strokeWidth="0.6" fill="none" opacity="0.7" />
      </svg>

      <p className="mt-2 font-heading tracking-[0.25em] text-[11px] md:text-xs text-[#611116]">
        ॥ श्री गणेशाय नमः ॥
      </p>
    </div>
  );
};

export default Ganesha;
