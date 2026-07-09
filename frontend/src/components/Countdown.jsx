import React, { useEffect, useState } from "react";

const pad = (n) => String(n).padStart(2, "0");

function getDiff(target) {
  const now = new Date();
  const diff = Math.max(0, target.getTime() - now.getTime());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, done: diff === 0 };
}

const Unit = ({ label, value, testid }) => (
  <div
    data-testid={testid}
    className="flex flex-col items-center justify-center border-t border-[#C5A059]/60 pt-5 pb-3 px-2 md:px-4 bg-[#FDF8ED]/50"
  >
    <span
      key={value}
      className="font-heading num-anim text-4xl md:text-6xl text-[#611116] leading-none tracking-tight tabular-nums"
    >
      {pad(value)}
    </span>
    <span className="mt-3 text-[10px] md:text-xs uppercase tracking-[0.35em] text-[#5C4B41]">
      {label}
    </span>
  </div>
);

export const Countdown = ({ target }) => {
  const [t, setT] = useState(() => getDiff(target));

  useEffect(() => {
    const id = setInterval(() => setT(getDiff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  return (
    <div data-testid="countdown-timer" className="w-full max-w-3xl mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
        <Unit label="Days"    value={t.days}    testid="countdown-days" />
        <Unit label="Hours"   value={t.hours}   testid="countdown-hours" />
        <Unit label="Minutes" value={t.minutes} testid="countdown-minutes" />
        <Unit label="Seconds" value={t.seconds} testid="countdown-seconds" />
      </div>
      {t.done && (
        <p data-testid="countdown-done" className="mt-8 text-center font-script text-3xl text-[#611116]">
          The day is here — thank you for celebrating with us.
        </p>
      )}
    </div>
  );
};

export default Countdown;
