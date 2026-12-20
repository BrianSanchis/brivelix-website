import { useId } from "react";

type Props = { className?: string };

/** Cadenas glossy « chiffré ». Les id de gradients sont uniques grâce à useId(). */
export function Lock({ className }: Props) {
  const uid = useId().replace(/:/g, "");
  const shk = `shk-${uid}`;
  const bod = `bod-${uid}`;
  const gls = `gls-${uid}`;
  return (
    <svg viewBox="0 0 120 150" role="img" aria-label="Cadenas chiffré" className={className}>
      <defs>
        <linearGradient id={shk} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#C4B5FD" />
          <stop offset=".5" stopColor="#7C3AED" />
          <stop offset="1" stopColor="#4C1D95" />
        </linearGradient>
        <radialGradient id={bod} cx=".38" cy=".3" r=".8">
          <stop offset="0" stopColor="#A78BFA" />
          <stop offset=".45" stopColor="#6D28D9" />
          <stop offset="1" stopColor="#2E1065" />
        </radialGradient>
        <linearGradient id={gls} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M32 62 V40 a28 28 0 0 1 56 0 V62"
        fill="none"
        stroke={`url(#${shk})`}
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M36 40 a24 24 0 0 1 20 -23"
        fill="none"
        stroke="#fff"
        strokeOpacity=".5"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle
        cx="60"
        cy="96"
        r="50"
        fill={`url(#${bod})`}
        stroke="#C4B5FD"
        strokeOpacity=".6"
        strokeWidth="2"
      />
      <g fill="none" stroke="#EDE9FE" strokeOpacity=".85" strokeWidth="1.6">
        <circle cx="60" cy="96" r="33" />
        <ellipse cx="60" cy="96" rx="14" ry="33" />
        <path d="M27 96 H93 M31 80 H89 M31 112 H89" />
        <path d="M40 74 L58 86 L80 78 M42 118 L60 106 L82 116 M58 86 L60 106" />
      </g>
      <g fill="#fff">
        <circle cx="40" cy="74" r="2.6" />
        <circle cx="80" cy="78" r="2.6" />
        <circle cx="42" cy="118" r="2.6" />
        <circle cx="82" cy="116" r="2.6" />
        <circle cx="58" cy="86" r="2.2" />
        <circle cx="60" cy="106" r="2.2" />
      </g>
      <circle cx="60" cy="92" r="7" fill="#1E0B3D" />
      <path d="M56 95 L54 108 H66 L64 95 Z" fill="#1E0B3D" />
      <ellipse cx="54" cy="66" rx="30" ry="16" fill={`url(#${gls})`} />
    </svg>
  );
}
