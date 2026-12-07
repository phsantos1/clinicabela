import React from "react";

interface LotusMotionProps {
  variant?: "hero-back" | "hero-front" | "interlude" | "closing";
  className?: string;
}

/**
 * Signature SVG botanical system inspired by the Clínica Bela lotus.
 * Includes delicate petal veins and dual-tone magenta/teal accents.
 * Purely decorative (aria-hidden="true"); animated via GSAP timelines.
 */
export const LotusMotion: React.FC<LotusMotionProps> = ({
  variant = "hero-back",
  className = "",
}) => {
  if (variant === "hero-front") {
    return (
      <svg
        viewBox="0 0 600 420"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
      >
        <defs>
          <linearGradient id="frontPetalA" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C42B7B" stopOpacity="0.44" />
            <stop offset="100%" stopColor="#64133F" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="frontPetalTeal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#219E95" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#219E95" stopOpacity="0.04" />
          </linearGradient>
        </defs>
        <g data-lotus-petal="fg-1" style={{ transformOrigin: "470px 395px" }}>
          <path
            d="M470 395C410 342 355 250 375 152C446 188 486 282 470 395Z"
            fill="url(#frontPetalA)"
            stroke="rgba(233,208,223,0.28)"
            strokeWidth="1"
          />
          <path
            d="M468 386C442 308 415 240 383 168"
            stroke="rgba(233,208,223,0.22)"
            strokeWidth="0.75"
          />
        </g>
        <g data-lotus-petal="fg-2" style={{ transformOrigin: "515px 402px" }}>
          <path
            d="M515 402C438 376 332 336 286 258C378 242 458 298 515 402Z"
            fill="url(#frontPetalTeal)"
            stroke="rgba(33,158,149,0.34)"
            strokeWidth="1"
          />
        </g>
      </svg>
    );
  }

  if (variant === "interlude" || variant === "closing") {
    return (
      <svg
        viewBox="0 0 720 460"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
      >
        <defs>
          <linearGradient id="lotusSilkGrad" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#E9D0DF" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#9B165C" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <g data-lotus-petal="c-1" style={{ transformOrigin: "360px 412px" }}>
          <path
            d="M360 412C304 290 304 148 360 40C416 148 416 290 360 412Z"
            fill="url(#lotusSilkGrad)"
            stroke="rgba(233,208,223,0.38)"
            strokeWidth="1"
          />
          <path
            d="M360 400V68"
            stroke="rgba(233,208,223,0.22)"
            strokeWidth="0.75"
          />
        </g>
        <g data-lotus-petal="c-2" style={{ transformOrigin: "340px 412px" }}>
          <path
            d="M340 412C244 326 188 210 208 102C289 154 335 266 340 412Z"
            fill="url(#lotusSilkGrad)"
            stroke="rgba(233,208,223,0.26)"
            strokeWidth="1"
          />
        </g>
        <g data-lotus-petal="c-3" style={{ transformOrigin: "380px 412px" }}>
          <path
            d="M380 412C476 326 532 210 512 102C431 154 385 266 380 412Z"
            fill="url(#lotusSilkGrad)"
            stroke="rgba(233,208,223,0.26)"
            strokeWidth="1"
          />
        </g>
        <g data-lotus-petal="c-4" style={{ transformOrigin: "320px 416px" }}>
          <path
            d="M320 416C204 382 108 296 92 198C188 214 274 296 320 416Z"
            stroke="rgba(33,158,149,0.42)"
            strokeWidth="1.2"
          />
        </g>
        <g data-lotus-petal="c-5" style={{ transformOrigin: "400px 416px" }}>
          <path
            d="M400 416C516 382 612 296 628 198C532 214 446 296 400 416Z"
            stroke="rgba(33,158,149,0.42)"
            strokeWidth="1.2"
          />
        </g>
      </svg>
    );
  }

  // hero-back: 7-petal botanical architecture with delicate inner vein lines
  return (
    <svg
      viewBox="0 0 840 720"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id="heroPetalFill" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#C42B7B" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#420928" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id="heroTealStroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#219E95" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#219E95" stopOpacity="0.06" />
        </linearGradient>
      </defs>

      <g data-lotus-petal="bg-1" style={{ transformOrigin: "460px 640px" }}>
        <path
          d="M460 640C385 470 390 245 460 75C530 245 535 470 460 640Z"
          fill="url(#heroPetalFill)"
          stroke="rgba(233,208,223,0.26)"
          strokeWidth="1.2"
        />
        <path
          d="M460 622V104"
          stroke="rgba(233,208,223,0.16)"
          strokeWidth="0.8"
        />
      </g>

      <g data-lotus-petal="bg-2" style={{ transformOrigin: "440px 640px" }}>
        <path
          d="M440 640C315 510 250 325 270 155C375 230 430 405 440 640Z"
          fill="url(#heroPetalFill)"
          stroke="rgba(233,208,223,0.2)"
          strokeWidth="1.1"
        />
        <path
          d="M432 618C372 475 328 335 280 176"
          stroke="rgba(233,208,223,0.14)"
          strokeWidth="0.7"
        />
      </g>

      <g data-lotus-petal="bg-3" style={{ transformOrigin: "480px 640px" }}>
        <path
          d="M480 640C605 510 670 325 650 155C545 230 490 405 480 640Z"
          fill="url(#heroPetalFill)"
          stroke="rgba(233,208,223,0.2)"
          strokeWidth="1.1"
        />
        <path
          d="M488 618C548 475 592 335 640 176"
          stroke="rgba(233,208,223,0.14)"
          strokeWidth="0.7"
        />
      </g>

      <g data-lotus-petal="bg-4" style={{ transformOrigin: "420px 645px" }}>
        <path
          d="M420 645C270 570 175 420 175 265C295 310 380 445 420 645Z"
          stroke="url(#heroTealStroke)"
          strokeWidth="1.35"
        />
      </g>

      <g data-lotus-petal="bg-5" style={{ transformOrigin: "500px 645px" }}>
        <path
          d="M500 645C650 570 745 420 745 265C625 310 540 445 500 645Z"
          stroke="url(#heroTealStroke)"
          strokeWidth="1.35"
        />
      </g>

      <g data-lotus-petal="bg-6" style={{ transformOrigin: "405px 655px" }}>
        <path
          d="M405 655C245 620 120 515 75 390C195 395 315 485 405 655Z"
          fill="url(#heroPetalFill)"
          stroke="rgba(233,208,223,0.16)"
          strokeWidth="1"
        />
      </g>

      <g data-lotus-petal="bg-7" style={{ transformOrigin: "515px 655px" }}>
        <path
          d="M515 655C675 620 800 515 845 390C725 395 605 485 515 655Z"
          fill="url(#heroPetalFill)"
          stroke="rgba(233,208,223,0.16)"
          strokeWidth="1"
        />
      </g>
    </svg>
  );
};
