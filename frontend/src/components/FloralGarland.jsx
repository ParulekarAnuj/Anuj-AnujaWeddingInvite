import React from "react";

// Decorative floral garland (toran) hanging from the top of the hero.
// Uses inline SVG so there's no external asset dependency.
// `side` controls whether it hangs from left, right or spans the full width.

const Flower = ({ cx, cy, r = 4, color = "#D96B4A", petal = "#F4A582" }) => (
  <g transform={`translate(${cx} ${cy})`}>
    {/* Petals */}
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <ellipse
        key={a}
        cx={0}
        cy={-r * 0.9}
        rx={r * 0.55}
        ry={r * 0.9}
        fill={petal}
        transform={`rotate(${a})`}
      />
    ))}
    <circle r={r * 0.55} fill={color} />
    <circle r={r * 0.28} fill="#C5A059" />
  </g>
);

const Leaf = ({ cx, cy, rot = 0, color = "#6B8E5A" }) => (
  <path
    d={`M ${cx} ${cy} q 6 -2 10 -8 q -6 -2 -10 8 z`}
    fill={color}
    opacity="0.85"
    transform={`rotate(${rot} ${cx} ${cy})`}
  />
);

export const FloralGarland = ({ side = "left" }) => {
  const flip = side === "right" ? "scale(-1,1) translate(-100,0)" : "";
  return (
    <svg
      viewBox="0 0 100 260"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMin meet"
      className="absolute top-0 h-[280px] md:h-[360px] w-[160px] md:w-[220px] pointer-events-none select-none"
      style={{ [side]: 0 }}
      aria-hidden="true"
    >
      <g transform={flip}>
        {/* Hanging vine */}
        <path
          d="M 10 0 C 18 40 4 80 22 120 C 34 150 14 190 30 240"
          stroke="#4E7A3A"
          strokeWidth="1.2"
          fill="none"
          opacity="0.85"
        />
        <path
          d="M 40 0 C 46 40 30 80 48 130 C 60 170 40 210 56 250"
          stroke="#4E7A3A"
          strokeWidth="1"
          fill="none"
          opacity="0.7"
        />
        <path
          d="M 70 0 C 78 30 66 70 82 110"
          stroke="#4E7A3A"
          strokeWidth="0.8"
          fill="none"
          opacity="0.5"
        />

        {/* Leaves along vine */}
        <Leaf cx={14} cy={20} rot={20} />
        <Leaf cx={20} cy={55} rot={-30} />
        <Leaf cx={14} cy={95} rot={30} />
        <Leaf cx={24} cy={135} rot={-20} />
        <Leaf cx={20} cy={175} rot={40} />
        <Leaf cx={30} cy={210} rot={-25} />
        <Leaf cx={44} cy={30} rot={-15} color="#3E6A2E" />
        <Leaf cx={50} cy={80} rot={25} color="#3E6A2E" />
        <Leaf cx={44} cy={130} rot={-30} color="#3E6A2E" />
        <Leaf cx={54} cy={180} rot={20} color="#3E6A2E" />
        <Leaf cx={74} cy={20} rot={20} color="#3E6A2E" />
        <Leaf cx={78} cy={70} rot={-25} color="#3E6A2E" />

        {/* Marigold + pink flowers */}
        <Flower cx={12} cy={10} r={6} color="#E85A2A" petal="#F4A25C" />
        <Flower cx={22} cy={45} r={5} color="#D14A80" petal="#E88CB5" />
        <Flower cx={10} cy={78} r={7} color="#E85A2A" petal="#F4A25C" />
        <Flower cx={26} cy={110} r={5} color="#D14A80" petal="#E88CB5" />
        <Flower cx={16} cy={148} r={6} color="#E85A2A" petal="#F4A25C" />
        <Flower cx={28} cy={188} r={4.5} color="#B33A6E" petal="#D97CA6" />
        <Flower cx={22} cy={225} r={5} color="#E85A2A" petal="#F4A25C" />

        <Flower cx={42} cy={15} r={5} color="#D14A80" petal="#E88CB5" />
        <Flower cx={50} cy={55} r={6} color="#E85A2A" petal="#F4A25C" />
        <Flower cx={40} cy={100} r={4.5} color="#D14A80" petal="#E88CB5" />
        <Flower cx={54} cy={148} r={5.5} color="#E85A2A" petal="#F4A25C" />
        <Flower cx={44} cy={200} r={5} color="#B33A6E" petal="#D97CA6" />

        <Flower cx={72} cy={12} r={4.5} color="#E85A2A" petal="#F4A25C" />
        <Flower cx={80} cy={50} r={5} color="#D14A80" petal="#E88CB5" />
        <Flower cx={76} cy={92} r={4} color="#E85A2A" petal="#F4A25C" />

        {/* A few little bud dots */}
        <circle cx={8} cy={30} r={1.6} fill="#E85A2A" />
        <circle cx={30} cy={75} r={1.4} fill="#D14A80" />
        <circle cx={18} cy={125} r={1.5} fill="#E85A2A" />
        <circle cx={36} cy={160} r={1.3} fill="#D14A80" />
      </g>
    </svg>
  );
};

export default FloralGarland;
