import React from "react";

export const OrnamentDivider = ({ label }) => {
  return (
    <div className="flex items-center gap-4 justify-center w-full max-w-md mx-auto text-[#C5A059]">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C5A059] to-[#C5A059]/60" />
      <svg width="34" height="34" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="2" fill="#C5A059" />
        <circle cx="20" cy="20" r="8" stroke="#C5A059" strokeWidth="1" />
        <circle cx="20" cy="20" r="14" stroke="#C5A059" strokeWidth="0.6" strokeDasharray="2 3" />
        <path d="M20 4 L21 12 L20 14 L19 12 Z" fill="#C5A059" />
        <path d="M20 36 L21 28 L20 26 L19 28 Z" fill="#C5A059" />
        <path d="M4 20 L12 21 L14 20 L12 19 Z" fill="#C5A059" />
        <path d="M36 20 L28 21 L26 20 L28 19 Z" fill="#C5A059" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C5A059] to-[#C5A059]/60" />
      {label && (
        <span className="sr-only">{label}</span>
      )}
    </div>
  );
};

export default OrnamentDivider;
