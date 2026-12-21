import type { SVGProps } from "react";

/**
 * Logo Brivelix (vectoriel, source : public/brivelix-mark.svg).
 * Composant sans hook : utilisable dans les pages ET dans les images générées par next/og.
 */
export function BrivelixMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 99 99" fill="none" aria-hidden focusable={false} {...props}>
      <g opacity="0.84">
        <path
          opacity="0.4"
          d="M94.4622 43.8022C90.1747 48.0897 83.2233 48.0897 78.9358 43.8022C74.6483 39.5147 74.6483 32.5633 78.9358 28.2758C83.2233 23.9883 90.1747 23.9883 94.4622 28.2758C98.7497 32.5633 98.7497 39.5147 94.4622 43.8022Z"
          fill="white"
        />
        <path
          opacity="0.6"
          d="M94.453 43.7983C90.1655 48.0858 83.2141 48.0858 78.9266 43.7983L63.5933 28.4651C59.3058 24.1776 52.3544 24.1776 48.0669 28.4651C43.7794 32.7526 43.7794 39.704 48.0669 43.9915L63.4002 59.3247C67.6877 63.6122 74.6391 63.6123 78.9266 59.3247L94.453 43.7983Z"
          fill="white"
        />
        <path
          d="M78.9259 59.3282C74.6384 63.6157 67.687 63.6157 63.3995 59.3282L33.6405 29.5692C27.9239 23.8526 18.6553 23.8526 12.9387 29.5692L0 42.5079C4.2875 38.2204 11.2389 38.2204 15.5264 42.5079L47.8731 74.8546C52.1606 79.1421 59.112 79.1421 63.3995 74.8546L78.9259 59.3282Z"
          fill="white"
        />
      </g>
    </svg>
  );
}
