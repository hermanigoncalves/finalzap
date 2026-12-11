"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Check, Code2, Play, ShieldCheck, Smartphone, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const INJECTED_STYLES = `
  .gsap-reveal { visibility: hidden; }
  .hero-text-wrapper .gsap-reveal { visibility: visible; }
  .cinematic-track { height: var(--cinematic-track-height); }
  @media (prefers-reduced-motion: reduce), (max-height: 560px) {
      .cinematic-track { height: auto; }
      .cinematic-track .cinematic-stage { position: relative; height: auto; min-height: 0; }
      .cinematic-track .hero-text-wrapper { position: relative; padding-block: 3rem; }
      .cinematic-track .cta-wrapper, .cinematic-track .cinematic-card-layer { display: none; }
      .cinematic-demo .cinematic-stage { display: block; }
      .cinematic-demo .cinematic-card-layer { display: flex; position: relative; }
      .cinematic-demo .main-card { visibility: visible; width: 100%; height: auto; border-radius: 0; }
      .cinematic-demo .card-cover-overlay,
      .cinematic-demo .card-left-text,
      .cinematic-demo .card-right-text,
      .cinematic-demo .floating-badge { display: none; }
      .cinematic-demo .main-card > .relative { display: block; }
      .cinematic-demo .mockup-scroll-wrapper { visibility: visible; height: 600px; }
      .cinematic-demo .mockup-scroll-wrapper > div { transform: none; }
  }

  .film-grain {
      position: absolute; inset: 0; width: 100%; height: 100%;
      pointer-events: none; z-index: 50; opacity: 0.05; mix-blend-mode: overlay;
      background: url('data:image/svg+xml;utf8,<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><filter id="noiseFilter"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(%23noiseFilter)"/></svg>');
  }

  .bg-grid-theme {
      background-size: 60px 60px;
      background-image: 
          linear-gradient(to right, color-mix(in srgb, var(--color-foreground) 5%, transparent) 1px, transparent 1px),
          linear-gradient(to bottom, color-mix(in srgb, var(--color-foreground) 5%, transparent) 1px, transparent 1px);
      mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
      -webkit-mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
  }

  .text-3d-matte {
      color: var(--color-foreground);
      text-shadow: 
          0 10px 30px color-mix(in srgb, var(--color-foreground) 20%, transparent), 
          0 2px 4px color-mix(in srgb, var(--color-foreground) 10%, transparent);
  }

  .text-silver-matte {
      background: linear-gradient(180deg, var(--color-foreground) 0%, color-mix(in srgb, var(--color-foreground) 40%, transparent) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      transform: translateZ(0);
      filter: 
          drop-shadow(0px 10px 20px color-mix(in srgb, var(--color-foreground) 15%, transparent)) 
          drop-shadow(0px 2px 4px color-mix(in srgb, var(--color-foreground) 10%, transparent));
  }

  .text-card-silver-matte {
      background: linear-gradient(180deg, #FFFFFF 0%, #A1A1AA 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      transform: translateZ(0);
      filter: 
          drop-shadow(0px 12px 24px rgba(0,0,0,0.8)) 
          drop-shadow(0px 4px 8px rgba(0,0,0,0.6));
  }

  .premium-depth-card {
      background: linear-gradient(145deg, #162C6D 0%, #0A101D 100%);
      box-shadow: 
          0 40px 100px -20px rgba(0, 0, 0, 0.9),
          0 20px 40px -20px rgba(0, 0, 0, 0.8),
          inset 0 1px 2px rgba(255, 255, 255, 0.2),
          inset 0 -2px 4px rgba(0, 0, 0, 0.8);
      border: 1px solid rgba(255, 255, 255, 0.04);
      position: relative;
  }

  .premium-depth-card--forest {
      background: linear-gradient(145deg, #0E4B39 0%, #061D17 100%);
      border: 1px solid rgba(240, 198, 70, 0.14);
  }

  .card-sheen {
      position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 50;
      background: radial-gradient(800px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.06) 0%, transparent 40%);
      mix-blend-mode: screen; transition: opacity 0.3s ease;
  }

  .iphone-bezel {
      background-color: #111;
      box-shadow: 
          inset 0 0 0 2px #52525B, 
          inset 0 0 0 7px #000, 
          0 40px 80px -15px rgba(0,0,0,0.9),
          0 15px 25px -5px rgba(0,0,0,0.7);
      transform-style: preserve-3d;
  }

  .hardware-btn {
      background: linear-gradient(90deg, #404040 0%, #171717 100%);
      box-shadow: 
          -2px 0 5px rgba(0,0,0,0.8),
          inset -1px 0 1px rgba(255,255,255,0.15),
          inset 1px 0 2px rgba(0,0,0,0.8);
      border-left: 1px solid rgba(255,255,255,0.05);
  }
  
  .screen-glare {
      background: linear-gradient(110deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 45%);
  }

  .widget-depth {
      background: linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%);
      box-shadow: 
          0 10px 20px rgba(0,0,0,0.3),
          inset 0 1px 1px rgba(255,255,255,0.05),
          inset 0 -1px 1px rgba(0,0,0,0.5);
      border: 1px solid rgba(255,255,255,0.03);
  }

  .floating-ui-badge {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.01) 100%);
      backdrop-filter: blur(24px); 
      -webkit-backdrop-filter: blur(24px);
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      transform: translateZ(0);
      -webkit-transform: translateZ(0);
      isolation: isolate;
      box-shadow: 
          0 0 0 1px rgba(255, 255, 255, 0.1),
          0 25px 50px -12px rgba(0, 0, 0, 0.8),
          inset 0 1px 1px rgba(255,255,255,0.2),
          inset 0 -1px 1px rgba(0,0,0,0.5);
  }

  .btn-modern-light, .btn-modern-dark, .btn-gold-cta {
      transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
  }
  .btn-modern-light {
      background: linear-gradient(180deg, #FFFFFF 0%, #F1F5F9 100%);
      color: #0F172A;
      box-shadow: 0 0 0 1px rgba(0,0,0,0.05), 0 2px 4px rgba(0,0,0,0.1), 0 12px 24px -4px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,1), inset 0 -3px 6px rgba(0,0,0,0.06);
  }
  .btn-modern-light:hover {
      transform: translateY(-3px);
      box-shadow: 0 0 0 1px rgba(0,0,0,0.05), 0 6px 12px -2px rgba(0,0,0,0.15), 0 20px 32px -6px rgba(0,0,0,0.4), inset 0 1px 1px rgba(255,255,255,1), inset 0 -3px 6px rgba(0,0,0,0.06);
  }
  .btn-modern-light:active {
      transform: translateY(1px);
      background: linear-gradient(180deg, #F1F5F9 0%, #E2E8F0 100%);
      box-shadow: 0 0 0 1px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.1), inset 0 3px 6px rgba(0,0,0,0.1), inset 0 0 0 1px rgba(0,0,0,0.02);
  }
  .btn-modern-dark {
      background: linear-gradient(180deg, #27272A 0%, #18181B 100%);
      color: #FFFFFF;
      box-shadow: 0 0 0 1px rgba(255,255,255,0.1), 0 2px 4px rgba(0,0,0,0.6), 0 12px 24px -4px rgba(0,0,0,0.9), inset 0 1px 1px rgba(255,255,255,0.15), inset 0 -3px 6px rgba(0,0,0,0.8);
  }
  .btn-modern-dark:hover {
      transform: translateY(-3px);
      background: linear-gradient(180deg, #3F3F46 0%, #27272A 100%);
      box-shadow: 0 0 0 1px rgba(255,255,255,0.15), 0 6px 12px -2px rgba(0,0,0,0.7), 0 20px 32px -6px rgba(0,0,0,1), inset 0 1px 1px rgba(255,255,255,0.2), inset 0 -3px 6px rgba(0,0,0,0.8);
  }
  .btn-modern-dark:active {
      transform: translateY(1px);
      background: #18181B;
      box-shadow: 0 0 0 1px rgba(255,255,255,0.05), inset 0 3px 8px rgba(0,0,0,0.9), inset 0 0 0 1px rgba(0,0,0,0.5);
  }
  .btn-gold-cta {
      background: linear-gradient(180deg, #F0C646 0%, #D4A417 60%, #B4870E 100%);
      color: #062119;
      box-shadow:
          0 0 0 1px rgba(240, 198, 70, 0.5),
          0 16px 36px -8px rgba(212, 164, 23, 0.55),
          inset 0 1px 1px rgba(255, 255, 255, 0.75),
          inset 0 -3px 6px rgba(6, 33, 25, 0.2);
  }
  .btn-gold-cta:hover {
      transform: translateY(-3px);
      background: linear-gradient(180deg, #F0C646 0%, #F0C646 45%, #D4A417 100%);
      box-shadow:
          0 0 0 1px rgba(240, 198, 70, 0.75),
          0 22px 44px -8px rgba(212, 164, 23, 0.7),
          inset 0 1px 1px rgba(255, 255, 255, 0.9),
          inset 0 -3px 6px rgba(6, 33, 25, 0.2);
  }
  .btn-gold-cta:active {
      transform: translateY(1px);
      background: linear-gradient(180deg, #D4A417 0%, #B4870E 100%);
      box-shadow:
          0 0 0 1px rgba(240, 198, 70, 0.35),
          0 6px 14px -4px rgba(212, 164, 23, 0.4),
          inset 0 3px 6px rgba(6, 33, 25, 0.3);
  }

  .progress-ring {
      transform: rotate(-90deg);
      transform-origin: center;
      stroke-dasharray: 120;
      stroke-dashoffset: 120;
      stroke-linecap: round;
  }

  .dh-wave {
      --dh-wave-colour: var(--dh-accent, #2563ff);
      --dh-bg: var(--color-background, #09090b);
      position: relative;
      overflow: hidden;
      width: 100%;
      height: 100%;
      background: var(--dh-bg);
      color: #fff;
  }
  .dh-wave-art {
      position: absolute;
      inset: 0 0 auto;
      width: 100%;
      height: max(760px, 60vw);
      pointer-events: none;
  }
  .dh-wave-content {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding: clamp(96px, 16vh, 170px) 24px 0;
  }
  .dh-wave--docked .dh-wave-content {
      padding: clamp(48px, 8.5vh, 92px) 24px 0;
  }
  .dh-wave--phone {
      --dh-bg: #070b14;
      position: absolute;
      inset: 0 0 auto;
      height: 255px;
      pointer-events: none;
  }
  .dh-wave--phone .dh-wave-art {
      height: 255px;
  }
  .dh-wave--phone .dh-wave-content {
      display: none;
  }
  .dh-phone-swatch {
      background-color: #2563ff;
      background-image: radial-gradient(circle, rgba(255, 255, 255, 0.35) 1px, transparent 1px);
      background-size: 4px 4px;
  }
  .dh-phone-swatch--forest {
      background-color: #10A36A;
  }
  .dh-wave-deep,
  .dh-wave-top {
      stop-color: color-mix(in srgb, var(--dh-wave-colour) 82%, #000);
      fill: color-mix(in srgb, var(--dh-wave-colour) 82%, #000);
  }
  .dh-wave-mid {
      stop-color: var(--dh-wave-colour);
  }
  .dh-wave-pale {
      stop-color: color-mix(in srgb, var(--dh-wave-colour) 60%, var(--dh-bg));
  }
  .dh-wave-foam {
      fill: color-mix(in srgb, var(--dh-wave-colour) 28%, var(--dh-bg));
  }
  @keyframes dh-wave-tide {
      from { transform: translate3d(0, -6px, 0); }
      to { transform: translate3d(0, 22px, 0); }
  }
  .dh-wave-tide {
      animation: dh-wave-tide 7s ease-in-out infinite alternate;
      will-change: transform;
  }
  .dh-wave-tide--slow {
      animation-duration: 9s;
      animation-delay: -3s;
  }
  @media (prefers-reduced-motion: reduce) {
      .dh-wave-tide { animation: none; }
  }

  @property --dh-dbutton-from {
      syntax: "<percentage>";
      inherits: true;
      initial-value: 58%;
  }
  .dh-dbutton {
      --dh-dbutton-colour: var(--dh-accent, #2563ff);
      --dh-dbutton-dots: color-mix(in oklab, var(--dh-dbutton-colour) 62%, #000);
      --dh-dbutton-from: 58%;
      position: relative;
      isolation: isolate;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.6em;
      height: 2.75em;
      padding: 0 1.05em 0 1.2em;
      overflow: hidden;
      border: 0;
      border-radius: 0.65em;
      background: var(--dh-dbutton-colour);
      box-shadow:
          inset 0 0 0 1px rgb(255 255 255 / 0.3),
          0 8px 24px rgb(0 0 0 / 0.3);
      color: var(--dh-on-accent, #fff);
      font-size: 0.95rem;
      font-weight: 500;
      letter-spacing: -0.01em;
      text-decoration: none;
      cursor: pointer;
      transition:
          --dh-dbutton-from 700ms cubic-bezier(0.23, 1, 0.32, 1),
          transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
  }
  .dh-dbutton::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -1;
      background: var(--dh-dbutton-dots);
      -webkit-mask-image: radial-gradient(circle, #000 0.085em, transparent 0.11em), linear-gradient(90deg, transparent var(--dh-dbutton-from), #000 calc(var(--dh-dbutton-from) + 55%));
      mask-image: radial-gradient(circle, #000 0.085em, transparent 0.11em), linear-gradient(90deg, transparent var(--dh-dbutton-from), #000 calc(var(--dh-dbutton-from) + 55%));
      -webkit-mask-size: 0.3em 0.3em, auto;
      mask-size: 0.3em 0.3em, auto;
      -webkit-mask-composite: source-in;
      mask-composite: intersect;
  }
  .dh-dbutton svg {
      transition: transform 350ms cubic-bezier(0.23, 1, 0.32, 1);
  }
  .dh-dbutton:active {
      transform: scale(0.97);
  }
  .dh-dbutton:focus-visible {
      outline: 2px solid var(--dh-faint, #8a8a8a);
      outline-offset: 2px;
  }
  @media (hover: hover) {
      .dh-dbutton:hover {
          --dh-dbutton-from: 8%;
      }
      .dh-dbutton:hover svg {
          transform: translateX(0.2em);
      }
  }
  .dh-dbutton[data-quiet] {
      --dh-dbutton-dots: color-mix(in srgb, var(--dh-dbutton-colour) 34%, transparent);
      background: var(--dh-raised, #fff);
      box-shadow:
          0 0 0 0.5px var(--dh-edge, #d6d6d2),
          0 8px 24px rgb(0 0 0 / 0.16);
      color: var(--dh-fg, #171717);
  }
  @media (prefers-reduced-motion: reduce) {
      .dh-dbutton,
      .dh-dbutton svg {
          transition: none;
      }
  }
  .dh-dbutton-row {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 0.75em;
  }
  .dh-dbutton--sm {
      height: 26px;
      padding: 0 10px;
      font-size: 10px;
      border-radius: 8px;
      gap: 5px;
  }
  .dh-dbutton--sm svg {
      width: 10px;
      height: 10px;
  }
`;

const DH_WAVE_PATH = "M-200 -60H1480V250C1380 215 1150 200 1040 250C960 290 940 330 860 350C700 395 560 400 420 360C280 320 120 300 -200 340Z";
const DH_FOAM_PATH = "M-200 -60H1480V282C1380 247 1150 232 1040 282C960 322 940 362 860 382C700 427 560 432 420 392C280 352 120 332 -200 372Z";
const DH_SOLID_PATH = "M-200 -60H1480V140C1380 105 1150 90 1040 140C960 180 940 220 860 240C700 285 560 290 420 250C280 210 120 190 -200 230Z";

export function DitherWave({ children, className }: { children?: React.ReactNode; className?: string }) {
  const uid = React.useId().replace(/:/g, "");
  const seaId = `dhw-sea-${uid}`;
  const dotsId = `dhw-dots-${uid}`;
  const ditherId = `dhw-dither-${uid}`;
  const softId = `dhw-soft-${uid}`;
  const gridId = `dhw-grid-${uid}`;
  const seaMaskId = `dhw-sea-mask-${uid}`;
  const foamMaskId = `dhw-foam-mask-${uid}`;

  return (
    <section className={cn("dh-wave", className)}>
      <svg className="dh-wave-art" viewBox="0 0 1280 760" preserveAspectRatio="xMidYMin slice" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={seaId} x1="0" y1="0" x2="0" y2="660" gradientUnits="userSpaceOnUse">
            <stop className="dh-wave-deep" offset="0" />
            <stop className="dh-wave-mid" offset=".55" />
            <stop className="dh-wave-pale" offset="1" />
          </linearGradient>
          <pattern id={dotsId} width="5" height="5" patternUnits="userSpaceOnUse">
            <rect width="3.6" height="3.6" fill="#fff" />
          </pattern>
          <filter id={ditherId} x="-10%" y="-20%" width="120%" height="180%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceAlpha" stdDeviation="30" result="blur" />
            <feTurbulence type="fractalNoise" baseFrequency="0.21" numOctaves="1" seed="11" result="noise" />
            <feColorMatrix in="noise" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.7 0 0 0 -0.35" result="grain" />
            <feComposite in="blur" in2="grain" operator="arithmetic" k1="0" k2="1" k3="1" k4="-1" result="sum" />
            <feComponentTransfer in="sum">
              <feFuncA type="linear" slope="60" intercept="0" />
            </feComponentTransfer>
          </filter>
          <filter id={softId} x="-10%" y="-20%" width="120%" height="160%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
          <mask id={gridId} maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="660">
            <rect width="1280" height="660" fill={`url(#${dotsId})`} />
          </mask>
          <mask id={seaMaskId} maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="660" style={{ maskType: "alpha" }}>
            <g mask={`url(#${gridId})`}>
              <path filter={`url(#${ditherId})`} fill="#fff" d={DH_WAVE_PATH} />
            </g>
          </mask>
          <mask id={foamMaskId} maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="660" style={{ maskType: "alpha" }}>
            <g mask={`url(#${gridId})`}>
              <path filter={`url(#${ditherId})`} fill="#fff" d={DH_FOAM_PATH} />
            </g>
          </mask>
        </defs>
        <rect className="dh-wave-top" width="1280" height="200" />
        <g transform="translate(0 100)">
          <rect className="dh-wave-foam dh-wave-tide dh-wave-tide--slow" width="1280" height="660" mask={`url(#${foamMaskId})`} />
          <rect className="dh-wave-tide" width="1280" height="660" fill={`url(#${seaId})`} mask={`url(#${seaMaskId})`} />
          <path className="dh-wave-tide" filter={`url(#${softId})`} fill={`url(#${seaId})`} d={DH_SOLID_PATH} />
        </g>
      </svg>
      <div className="dh-wave-content">{children}</div>
    </section>
  );
}

export interface DitherButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  quiet?: boolean;
  arrow?: boolean;
}

export function DitherButton({ children, quiet = false, arrow = true, className, ...props }: DitherButtonProps) {
  return (
    <a className={cn("dh-dbutton", className)} data-quiet={quiet ? "" : undefined} {...props}>
      {children}
      {arrow && <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />}
    </a>
  );
}

export interface HeroCtaConfig {
  label: string;
  sublabel: string;
  href: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  icon?: React.ReactNode;
}

export interface HeroBadgeConfig {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}

export interface HeroPhoneFeatureConfig {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  tag?: string;
  accent?: "blue" | "emerald" | "indigo";
}

export interface CinematicHeroProps extends React.HTMLAttributes<HTMLDivElement> {
  brandName?: string;
  brandLogo?: string;
  brandClassName?: string;
  eyebrow?: string;
  tagline1?: string;
  tagline2?: string;
  taglineClassName?: string;
  heroLead?: React.ReactNode;
  showInitialCta?: boolean;
  showFinalCta?: boolean;
  ctaFootnote?: React.ReactNode;
  themeVariant?: "blue" | "forest";
  cardHeading?: string;
  cardDescription?: React.ReactNode;
  cardCoverImage?: string;
  cardCoverContent?: React.ReactNode;
  cardCoverAlt?: string;
  cardCoverHref?: string;
  cardAspectRatio?: number;
  dockCardAtEnd?: boolean;
  metricValue?: number;
  metricLabel?: string;
  metricSublabel?: string;
  ctaHeading?: string;
  ctaDescription?: string;
  showDitherWave?: boolean;
  ctaButtonsVariant?: "modern" | "dither" | "gold";
  phoneContent?: React.ReactNode;
  phoneEyebrow?: string;
  phoneTitle?: string;
  phoneAvatar?: string;
  phonePreviewImage?: string;
  phonePreviewAlt?: string;
  phonePreviewTag?: string;
  phoneFeatures?: [HeroPhoneFeatureConfig, HeroPhoneFeatureConfig];
  badges?: [HeroBadgeConfig, HeroBadgeConfig];
  primaryCta?: HeroCtaConfig;
  secondaryCta?: HeroCtaConfig;
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
  scrollDistancePx?: number;
}

const DEFAULT_BADGES: [HeroBadgeConfig, HeroBadgeConfig] = [
  {
    icon: <Zap className="w-4 h-4 lg:w-5 lg:h-5 text-blue-300" aria-hidden="true" />,
    title: "1 Year Streak",
    subtitle: "Milestone unlocked",
  },
  {
    icon: <ShieldCheck className="w-4 h-4 lg:w-5 lg:h-5 text-indigo-300" aria-hidden="true" />,
    title: "Sponsor Update",
    subtitle: "Shared successfully",
  },
];

const DEFAULT_PHONE_FEATURES: [HeroPhoneFeatureConfig, HeroPhoneFeatureConfig] = [
  {
    icon: <Code2 className="w-4 h-4 text-blue-400" aria-hidden="true" />,
    title: "Daily Check-in",
    subtitle: "Streak verified",
    tag: "LIVE",
    accent: "blue",
  },
  {
    icon: <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />,
    title: "Timeline Synced",
    subtitle: "All logs backed up",
    tag: "OK",
    accent: "emerald",
  },
];

function findScrollContainer(el: HTMLElement | null): HTMLElement | Window {
  let node = el?.parentElement ?? null;
  while (node && node !== document.body && node !== document.documentElement) {
    const { overflowY } = window.getComputedStyle(node);
    if (/(auto|scroll|overlay)/.test(overflowY) && node.scrollHeight > node.clientHeight) {
      return node;
    }
    node = node.parentElement;
  }
  return window;
}

export function CinematicHero({
  brandName = "Sobers",
  brandClassName,
  brandLogo,
  eyebrow,
  tagline1 = "Track the journey,",
  tagline2 = "not just the days.",
  taglineClassName,
  heroLead,
  showInitialCta = false,
  showFinalCta = true,
  ctaFootnote,
  themeVariant = "blue",
  cardHeading = "Accountability, redefined.",
  cardDescription = (
    <>
      <span className="text-white font-semibold">Sobers</span> empowers sponsors and sponsees in 12-step recovery programs with structured accountability, precise sobriety tracking, and beautiful visual timelines.
    </>
  ),
  cardCoverImage,
  cardCoverContent,
  cardCoverAlt = "Preview",
  cardCoverHref,
  cardAspectRatio,
  dockCardAtEnd = false,
  metricValue = 365,
  metricLabel = "Days Sober",
  metricSublabel = "Timeline synced",
  ctaHeading = "Start your recovery.",
  ctaDescription = "Join thousands of others in the 12-step program and take control of your timeline today.",
  showDitherWave = false,
  ctaButtonsVariant = "modern",
  phoneContent,
  phoneEyebrow = "Today",
  phoneTitle = "Journey",
  phoneAvatar = "JS",
  phonePreviewImage,
  phonePreviewAlt = "Preview",
  phonePreviewTag = "Featured",
  phoneFeatures = DEFAULT_PHONE_FEATURES,
  badges = DEFAULT_BADGES,
  primaryCta,
  secondaryCta,
  scrollContainerRef,
  scrollDistancePx = 7000,
  className,
  ...props
}: CinematicHeroProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mainCardRef = useRef<HTMLDivElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLElement | Window | null>(null);

  const hasCardCover = Boolean(cardCoverContent || cardCoverImage);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const isForest = themeVariant === "forest";
  const ringStroke = isForest ? "#D4A417" : "#3B82F6";

  useEffect(() => {
    if (phoneContent || window.matchMedia("(prefers-reduced-motion: reduce), (max-height: 560px), (pointer: coarse)").matches) return;

    let frameId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const scroller = scrollContainerRef?.current ?? scrollerRef.current ?? window;
      const scrollTop = scroller instanceof Window ? scroller.scrollY : scroller.scrollTop;

      cancelAnimationFrame(frameId);

      frameId = requestAnimationFrame(() => {
        if (mainCardRef.current) {
          const rect = mainCardRef.current.getBoundingClientRect();
          const mouseX = e.clientX - rect.left;
          const mouseY = e.clientY - rect.top;

          mainCardRef.current.style.setProperty("--mouse-x", `${mouseX}px`);
          mainCardRef.current.style.setProperty("--mouse-y", `${mouseY}px`);

          if (mockupRef.current && scrollTop <= window.innerHeight * 2) {
            const xVal = (e.clientX / window.innerWidth - 0.5) * 2;
            const yVal = (e.clientY / window.innerHeight - 0.5) * 2;

            gsap.to(mockupRef.current, {
              rotationY: xVal * 12,
              rotationX: -yVal * 12,
              ease: "power3.out",
              duration: 1.2,
            });
          }
        }
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(frameId);
    };
  }, [scrollContainerRef, phoneContent]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (max-height: 560px)").matches) return;
    const detectedScroller = scrollContainerRef?.current ?? findScrollContainer(trackRef.current);
    scrollerRef.current = detectedScroller;
    const scroller = detectedScroller instanceof Window ? undefined : detectedScroller;

    const getCollapsedCardMetrics = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const mobile = vw < 768;
      if (!cardAspectRatio) {
        return {
          width: mobile ? vw * 0.92 : vw * 0.85,
          height: mobile ? vh * 0.92 : vh * 0.85,
          borderRadius: mobile ? 32 : 40,
        };
      }
      const maxW = vw * (mobile ? 0.92 : 0.82);
      const maxH = vh * (mobile ? 0.8 : 0.82);
      const width = Math.min(maxW, maxH * cardAspectRatio);
      const height = width / cardAspectRatio;
      return {
        width: Math.round(width),
        height: Math.round(height),
        borderRadius: mobile ? 20 : 36,
      };
    };

    const getDockedCardMetrics = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const mobile = vw < 768;
      const ratio = cardAspectRatio ?? 1200 / 630;
      const topReserve = mobile
        ? Math.min(Math.max(vh * 0.43, 300), vh * 0.52)
        : Math.min(Math.max(vh * 0.4, 285), 365);
      const bottomMargin = mobile ? 24 : 32;
      const availH = Math.max(150, vh - topReserve - bottomMargin);
      const maxW = mobile ? vw * 0.92 : Math.min(vw * 0.78, 960);
      const width = Math.min(maxW, availH * ratio);
      const height = width / ratio;
      const remainingCenterY = topReserve + availH / 2;
      const topAnchoredCenterY = topReserve + height / 2 + 12;
      const targetCenterY = mobile
        ? Math.min(remainingCenterY, topAnchoredCenterY)
        : remainingCenterY;
      return {
        width: Math.round(width),
        height: Math.round(height),
        y: Math.round(targetCenterY - vh / 2),
        borderRadius: mobile ? 16 : 24,
      };
    };

    const initialCard = getCollapsedCardMetrics();

    const ctx = gsap.context(() => {
      gsap.set(".text-track", { autoAlpha: 0, y: 60, scale: 0.85, filter: "blur(20px)", rotationX: -20 });
      gsap.set(".text-days", { autoAlpha: 1, clipPath: "inset(-30% 100% -30% -10%)" });
      if (showInitialCta || heroLead) {
        gsap.set(".hero-initial-extra", { y: 12 });
      }

      gsap.set(".main-card", {
        y: window.innerHeight + 200,
        width: initialCard.width,
        height: initialCard.height,
        borderRadius: `${initialCard.borderRadius}px`,
        autoAlpha: 1,
      });
      if (hasCardCover) {
        gsap.set(".card-cover-overlay", { autoAlpha: 1, scale: 1 });
      }
      gsap.set([".card-left-text", ".card-right-text", ".mockup-scroll-wrapper", ".floating-badge", ".phone-widget"], { autoAlpha: 0 });
      gsap.set(".cta-wrapper", { autoAlpha: 0, scale: 0.8, filter: "blur(30px)", pointerEvents: "none" });

      {
        const introTl = gsap.timeline({ delay: 0.25 });
        introTl
          .to(".text-track", { duration: 1.5, autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", rotationX: 0, ease: "expo.out" })
          .to(".text-days", { duration: 1.2, clipPath: "inset(-30% -10% -30% -10%)", ease: "power4.inOut" }, "-=0.9")
          .set(".text-days", { clearProps: "clipPath" });
        if (showInitialCta || heroLead) {
          introTl.to(".hero-initial-extra", { duration: 0.8, autoAlpha: 1, y: 0, ease: "power3.out" }, "-=0.55");
        }
      }

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: trackRef.current,
          ...(scroller ? { scroller } : {}),
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      timelineRef.current = scrollTl;
      scrollTl
        .to([".hero-text-wrapper", ".bg-grid-theme"], { scale: 1.15, filter: "blur(20px)", opacity: 0.2, ease: "power2.inOut", duration: 2 }, 0)
        .set(".hero-text-wrapper", { pointerEvents: "none" }, 0.4)
        .to(".main-card", { y: 0, ease: "power3.inOut", duration: 2 }, 0)
        .to({}, { duration: 0.5 })
        .to(".main-card", { width: "100%", height: "100%", borderRadius: "0px", ease: "power3.inOut", duration: 1.5 }, "expand");

      if (hasCardCover) {
        scrollTl.to(".card-cover-overlay", { autoAlpha: 0, scale: 1.05, ease: "power2.inOut", duration: 1.1 }, "expand");
      }

      scrollTl
        .fromTo(
          ".mockup-scroll-wrapper",
          { y: 300, z: -500, rotationX: 50, rotationY: -30, autoAlpha: 0, scale: 0.6 },
          { y: 0, z: 0, rotationX: 0, rotationY: 0, autoAlpha: 1, scale: 1, ease: "expo.out", duration: 2.5 },
          "-=0.8"
        )
        .fromTo(".phone-widget", { y: 40, autoAlpha: 0, scale: 0.95 }, { y: 0, autoAlpha: 1, scale: 1, stagger: 0.15, ease: "back.out(1.2)", duration: 1.5 }, "-=1.5")
        .to(".progress-ring", { strokeDashoffset: 12, duration: 2, ease: "power3.inOut" }, "-=1.2")
        .to(".counter-val", { innerHTML: metricValue, snap: { innerHTML: 1 }, duration: 2, ease: "expo.out" }, "-=2.0")
        .fromTo(".floating-badge", { y: 100, autoAlpha: 0, scale: 0.7, rotationZ: -10 }, { y: 0, autoAlpha: 1, scale: 1, rotationZ: 0, ease: "back.out(1.5)", duration: 1.5, stagger: 0.2 }, "-=2.0")
        .fromTo(".card-left-text", { x: -50, autoAlpha: 0 }, { x: 0, autoAlpha: 1, ease: "power4.out", duration: 1.5 }, "-=1.5")
        .fromTo(".card-right-text", { x: 50, autoAlpha: 0, scale: 0.8 }, { x: 0, autoAlpha: 1, scale: 1, ease: "expo.out", duration: 1.5 }, "<")
        .addLabel("demonstracao")
        .to({}, { duration: 2.5 })
        .set(".hero-text-wrapper", { autoAlpha: 0, pointerEvents: "none" })
        .set(".cta-wrapper", { autoAlpha: 1, pointerEvents: showFinalCta ? "auto" : "none" })
        .to({}, { duration: 1.5 })
        .to(
          [".mockup-scroll-wrapper", ".card-left-text", ".card-right-text"],
          {
            scale: 0.9,
            y: -40,
            z: -200,
            autoAlpha: 0,
            ease: "power3.in",
            duration: 1.2,
            stagger: 0.05,
          },
          "outro"
        )
        .to(
          ".floating-badge",
          {
            scale: 0.9,
            y: -40,
            autoAlpha: 0,
            ease: "power3.in",
            duration: 1.2,
            stagger: 0.05,
          },
          "outro"
        )
        .to(
          ".main-card",
          {
            width: () => (dockCardAtEnd ? getDockedCardMetrics().width : getCollapsedCardMetrics().width),
            height: () => (dockCardAtEnd ? getDockedCardMetrics().height : getCollapsedCardMetrics().height),
            y: () => (dockCardAtEnd ? getDockedCardMetrics().y : 0),
            borderRadius: () => `${dockCardAtEnd ? getDockedCardMetrics().borderRadius : getCollapsedCardMetrics().borderRadius}px`,
            ease: "expo.inOut",
            duration: 1.8,
          },
          "pullback"
        );

      if (hasCardCover) {
        scrollTl.to(".card-cover-overlay", { autoAlpha: 1, scale: 1, ease: "power2.inOut", duration: 1.3 }, "pullback+=0.25");
      }

      scrollTl.to(".cta-wrapper", { scale: 1, filter: "blur(0px)", ease: "expo.inOut", duration: 1.8 }, "pullback");

      if (dockCardAtEnd) {
        scrollTl.to({}, { duration: 0.8 });
      } else {
        scrollTl
          .to({}, { duration: 0.4 })
          .to(".main-card", { y: -window.innerHeight - 300, ease: "power3.in", duration: 1.5 });
      }
    }, trackRef);

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(rafId);
      timelineRef.current = null;
      ctx.revert();
    };
  }, [metricValue, scrollContainerRef, scrollDistancePx, hasCardCover, cardAspectRatio, dockCardAtEnd, showInitialCta, showFinalCta, heroLead]);

  const abrirDemonstracao: React.MouseEventHandler<HTMLAnchorElement> = (event) => {
    secondaryCta?.onClick?.(event);
    if (event.defaultPrevented || secondaryCta?.href !== "#simulador" || !phoneContent) return;
    event.preventDefault();
    const timeline = timelineRef.current;
    const trigger = timeline?.scrollTrigger;
    if (timeline && trigger) {
      const progress = timeline.labels.demonstracao / timeline.duration();
      trigger.scroll(trigger.start + (trigger.end - trigger.start) * progress);
    } else {
      trackRef.current?.querySelector("#simulador")?.scrollIntoView({ block: "center" });
    }
  };

  const renderCtaBlock = (compact = false) => {
    const primaryHref = primaryCta?.href ?? "#";
    const primaryRel = primaryCta?.rel ?? (primaryCta?.target === "_blank" ? "noopener noreferrer" : undefined);
    const secondaryHref = secondaryCta?.href ?? "#";
    const secondaryRel = secondaryCta?.rel ?? (secondaryCta?.target === "_blank" ? "noopener noreferrer" : undefined);

    if (ctaButtonsVariant === "gold") {
      return (
        <div className="flex flex-col items-center gap-3">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={primaryHref}
              onClick={primaryCta?.onClick}
              target={primaryCta?.target}
              rel={primaryRel}
              aria-label={primaryCta?.ariaLabel ?? primaryCta?.label ?? "Quero organizar minha vida agora"}
              className={cn(
                "btn-gold-cta inline-flex items-center justify-center gap-2.5 rounded-2xl font-extrabold tracking-tight group focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-offset-2 focus:ring-offset-[#07291F]",
                compact ? "px-6 py-3.5 text-sm sm:text-base" : "px-8 py-4 text-base sm:text-lg"
              )}
            >
              <span>{primaryCta?.label ?? "Quero organizar minha vida agora"}</span>
              {primaryCta?.icon ?? (
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              )}
            </a>
            {secondaryCta && (
              <a
                href={secondaryHref}
                onClick={abrirDemonstracao}
                target={secondaryCta.target}
                rel={secondaryRel}
                aria-label={secondaryCta.ariaLabel ?? secondaryCta.label}
                className="inline-flex items-center justify-center rounded-2xl border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-amber-300/60 hover:bg-white/10"
              >
                {secondaryCta.label}
              </a>
            )}
          </div>
          {ctaFootnote && (
            <p className="text-xs sm:text-sm font-medium text-emerald-100/85 tracking-wide">
              {ctaFootnote}
            </p>
          )}
        </div>
      );
    }

    if (ctaButtonsVariant === "dither") {
      return (
        <div className="flex flex-col items-center gap-3">
          <div className="dh-dbutton-row">
            <DitherButton
              href={primaryHref}
              onClick={primaryCta?.onClick}
              target={primaryCta?.target}
              rel={primaryRel}
              aria-label={primaryCta?.ariaLabel ?? primaryCta?.label ?? "Explore"}
            >
              {primaryCta?.label ?? "Explore"}
            </DitherButton>
            <DitherButton
              quiet
              href={secondaryHref}
              onClick={abrirDemonstracao}
              target={secondaryCta?.target}
              rel={secondaryRel}
              aria-label={secondaryCta?.ariaLabel ?? secondaryCta?.label ?? "Learn more"}
            >
              {secondaryCta?.label ?? "Learn more"}
            </DitherButton>
          </div>
          {ctaFootnote && (
            <p className="text-xs sm:text-sm font-medium text-muted-foreground">
              {ctaFootnote}
            </p>
          )}
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center gap-3">
        <div className="flex flex-col sm:flex-row gap-6">
          <a
            href={primaryHref}
            onClick={primaryCta?.onClick}
            target={primaryCta?.target}
            rel={primaryRel}
            aria-label={primaryCta?.ariaLabel ?? `${primaryCta?.sublabel ?? "Download on the"} ${primaryCta?.label ?? "App Store"}`}
            className="btn-modern-light flex items-center justify-center gap-3 px-8 py-4 rounded-[1.25rem] group focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            {primaryCta?.icon ?? (
              <Smartphone className="w-7 h-7 transition-transform group-hover:scale-105" aria-hidden="true" />
            )}
            <div className="text-left">
              <div className="text-[10px] font-bold tracking-wider text-neutral-500 uppercase mb-[-2px]">{primaryCta?.sublabel ?? "Download on the"}</div>
              <div className="text-xl font-bold leading-none tracking-tight">{primaryCta?.label ?? "App Store"}</div>
            </div>
          </a>
          <a
            href={secondaryHref}
            onClick={abrirDemonstracao}
            target={secondaryCta?.target}
            rel={secondaryRel}
            aria-label={secondaryCta?.ariaLabel ?? `${secondaryCta?.sublabel ?? "Get it on"} ${secondaryCta?.label ?? "Google Play"}`}
            className="btn-modern-dark flex items-center justify-center gap-3 px-8 py-4 rounded-[1.25rem] group focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-background"
          >
            {secondaryCta?.icon ?? (
              <Play className="w-6 h-6 transition-transform group-hover:scale-105" aria-hidden="true" />
            )}
            <div className="text-left">
              <div className="text-[10px] font-bold tracking-wider text-neutral-400 uppercase mb-[-2px]">{secondaryCta?.sublabel ?? "Get it on"}</div>
              <div className="text-xl font-bold leading-none tracking-tight">{secondaryCta?.label ?? "Google Play"}</div>
            </div>
          </a>
        </div>
        {ctaFootnote && (
          <p className="text-xs sm:text-sm font-medium text-muted-foreground">
            {ctaFootnote}
          </p>
        )}
      </div>
    );
  };

  const renderDitherPhoneScreen = showDitherWave && !isForest;

  return (
    <div
      ref={trackRef}
      className={cn("cinematic-track relative w-full", phoneContent && "cinematic-demo", className)}
      style={{ "--cinematic-track-height": `calc(100svh + ${scrollDistancePx}px)` } as React.CSSProperties}
      {...props}
    >
      <div
        ref={containerRef}
        className="cinematic-stage sticky top-0 w-full h-[100svh] overflow-hidden flex items-center justify-center bg-background text-foreground font-sans antialiased"
        style={{ perspective: "1500px" }}
      >
        <style dangerouslySetInnerHTML={{ __html: INJECTED_STYLES }} />
        <div className="film-grain" aria-hidden="true" />
        <div className="bg-grid-theme absolute inset-0 z-0 pointer-events-none opacity-50" aria-hidden="true" />

        <div
          className={cn(
            "hero-text-wrapper absolute z-10 flex flex-col items-center justify-center text-center w-full px-4 will-change-transform transform-style-3d",
            showInitialCta ? "pt-6 pb-20 sm:py-12 pointer-events-auto" : "py-12 pointer-events-none"
          )}
        >
          {eyebrow && (
            <div
              className={cn(
                "text-track gsap-reveal inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] sm:text-xs font-bold tracking-wide uppercase mb-4 sm:mb-5",
                isForest
                  ? "border-amber-400/40 bg-emerald-950/75 text-amber-300 shadow-[0_8px_24px_-8px_rgba(212,164,23,0.35)]"
                  : "border-white/20 bg-white/10 text-blue-200"
              )}
            >
              {eyebrow}
            </div>
          )}
          <h1
            className={cn(
              "text-track gsap-reveal text-3d-matte font-bold tracking-tight mb-2 px-6 py-4 -my-4",
              taglineClassName ?? "text-5xl md:text-7xl lg:text-[6rem]"
            )}
          >
            {tagline1}{' '}
            <span className="text-days gsap-reveal text-silver-matte block font-extrabold">
              {tagline2}
            </span>
          </h1>
          {(heroLead || showInitialCta) && (
            <div className="hero-initial-extra gsap-reveal mt-5 sm:mt-7 flex flex-col items-center gap-5 sm:gap-6 max-w-2xl mx-auto">
              {heroLead && (
                <p className="text-sm sm:text-base md:text-lg font-normal leading-relaxed text-muted-foreground">
                  {heroLead}
                </p>
              )}
              {showInitialCta && renderCtaBlock(true)}
            </div>
          )}
        </div>

        <div
          className={cn(
            "cta-wrapper absolute z-10 flex flex-col items-center text-center w-full gsap-reveal will-change-transform",
            showDitherWave ? "inset-0" : "justify-center px-4 py-12"
          )}
        >
          {showFinalCta && (() => {
            const ctaInner = (
              <>
                <h2
                  className={cn(
                    "max-w-5xl font-bold tracking-tight px-8 py-5 -my-5",
                    dockCardAtEnd
                      ? "text-3xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] mb-4"
                      : "text-3xl sm:text-5xl lg:text-6xl mb-5",
                    showDitherWave ? "text-white drop-shadow-[0_10px_28px_rgba(0,0,0,0.35)]" : "text-silver-matte"
                  )}
                >
                  {ctaHeading}
                </h2>
                <p
                  className={cn(
                    "max-w-2xl mx-auto font-light leading-relaxed",
                    dockCardAtEnd ? "text-base md:text-lg mb-6" : "text-base sm:text-lg md:text-xl mb-8",
                    showDitherWave
                      ? isForest
                        ? "text-emerald-50/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.25)]"
                        : "text-blue-50/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.25)]"
                      : "text-muted-foreground mb-12"
                  )}
                >
                  {ctaDescription}
                </p>
                {renderCtaBlock(false)}
              </>
            );
            return showDitherWave ? (
              <DitherWave className={dockCardAtEnd ? "dh-wave--docked" : undefined}>{ctaInner}</DitherWave>
            ) : (
              ctaInner
            );
          })()}
        </div>

        <div className="cinematic-card-layer absolute inset-0 z-20 flex items-center justify-center pointer-events-none" style={{ perspective: "1500px" }}>
          <div
            ref={mainCardRef}
            className={cn(
              "main-card premium-depth-card relative overflow-hidden gsap-reveal flex items-center justify-center pointer-events-auto",
              isForest && "premium-depth-card--forest",
              !cardAspectRatio && "w-[92vw] md:w-[85vw] h-[92vh] md:h-[85vh] rounded-[32px] md:rounded-[40px]"
            )}
          >
            <div className="card-sheen" aria-hidden="true" />
            {hasCardCover && (
              <div
                className={cn(
                  "card-cover-overlay absolute inset-0 z-30 overflow-hidden ring-1 ring-white/15",
                  isForest ? "bg-[#061D17]" : "bg-[#09122B]"
                )}
              >
                {cardCoverContent ?? (cardCoverHref ? (
                  <a
                    href={cardCoverHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={cardCoverAlt}
                    className="block w-full h-full cursor-pointer"
                  >
                    <img
                      src={cardCoverImage}
                      alt={cardCoverAlt}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/10" />
                  </a>
                ) : (
                  <>
                    <img
                      src={cardCoverImage}
                      alt={cardCoverAlt}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/10 pointer-events-none" />
                  </>
                ))}
              </div>
            )}

            <div className="relative w-full h-full max-w-7xl mx-auto px-4 lg:px-12 flex flex-col justify-evenly lg:grid lg:grid-cols-3 items-center lg:gap-8 z-10 py-6 lg:py-0">
              <div className="card-right-text gsap-reveal order-1 lg:order-3 flex justify-center lg:justify-end z-20 w-full">
                {brandLogo ? (
                  <img
                    src={brandLogo}
                    alt={"Logo " + brandName}
                    width={224}
                    height={224}
                    className="h-20 w-20 object-contain drop-shadow-2xl md:h-28 md:w-28 lg:h-56 lg:w-56"
                  />
                ) : (
                <h2
                  className={cn(
                    "font-black uppercase tracking-tighter text-card-silver-matte lg:mt-0",
                    brandName.length > 8 ? "text-4xl md:text-5xl lg:text-[3.5rem] xl:text-[4.25rem]" : "text-5xl md:text-[5.5rem] lg:text-[7rem]",
                    brandClassName
                  )}
                >
                  {brandName}
                </h2>
                )}
              </div>

              <div id={phoneContent ? "simulador" : undefined} className="mockup-scroll-wrapper order-2 lg:order-2 relative w-full h-[380px] lg:h-[600px] flex items-center justify-center z-10" style={{ perspective: "1000px" }}>
                <div className="relative w-full h-full flex items-center justify-center transform scale-[0.65] md:scale-85 lg:scale-100">
                  <div
                    ref={mockupRef}
                    className="relative w-[280px] h-[580px] rounded-[3rem] iphone-bezel flex flex-col will-change-transform transform-style-3d"
                  >
                    <div className="absolute top-[120px] -left-[3px] w-[3px] h-[25px] hardware-btn rounded-l-md z-0" aria-hidden="true" />
                    <div className="absolute top-[160px] -left-[3px] w-[3px] h-[45px] hardware-btn rounded-l-md z-0" aria-hidden="true" />
                    <div className="absolute top-[220px] -left-[3px] w-[3px] h-[45px] hardware-btn rounded-l-md z-0" aria-hidden="true" />
                    <div className="absolute top-[170px] -right-[3px] w-[3px] h-[70px] hardware-btn rounded-r-md z-0 scale-x-[-1]" aria-hidden="true" />

                    <div className="absolute inset-[7px] bg-[#070b14] rounded-[2.5rem] overflow-hidden shadow-[inset_0_0_15px_rgba(0,0,0,1)] text-white z-10">
                      <div className="absolute inset-0 screen-glare z-40 pointer-events-none" aria-hidden="true" />

                      <div className="absolute top-[5px] left-1/2 -translate-x-1/2 w-[100px] h-[28px] bg-black rounded-full z-50 flex items-center justify-end px-3 shadow-[inset_0_-1px_2px_rgba(255,255,255,0.1)]">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)] animate-pulse" />
                      </div>

                      {phoneContent ?? (renderDitherPhoneScreen ? (
                        <>
                          <DitherWave className="dh-wave--phone" />
                          <div className="relative z-10 w-full h-full pt-11 px-3.5 pb-6 flex flex-col justify-between">
                            <div>
                              <div className="phone-widget flex items-center justify-between mb-2.5">
                                <div className="flex items-center gap-1.5">
                                  <span className="w-4 h-4 rounded-[5px] bg-white/15 border border-white/25 flex items-center justify-center">
                                    <span className="w-1.5 h-1.5 rounded-[2px] bg-white" />
                                  </span>
                                  <span className="text-[12px] font-semibold tracking-tight text-white">{phoneTitle}</span>
                                </div>
                                <span className="px-2 py-0.5 rounded-full bg-white/15 border border-white/25 text-[8px] font-semibold tracking-wider text-white backdrop-blur-md">
                                  {phoneAvatar}
                                </span>
                              </div>

                              <div className="phone-widget mb-2.5">
                                <p className="text-[19px] leading-[1.06] font-semibold tracking-[-0.03em] text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.3)]">
                                  {tagline1}
                                  <br />
                                  {tagline2}
                                </p>
                                <p className="text-[9.5px] text-blue-100/85 mt-1 leading-snug">
                                  {metricSublabel}
                                </p>
                                <div className="flex items-center gap-1.5 mt-2.5">
                                  <DitherButton
                                    href={primaryCta?.href ?? "#"}
                                    target={primaryCta?.target}
                                    rel={primaryCta?.rel ?? (primaryCta?.target === "_blank" ? "noopener noreferrer" : undefined)}
                                    className="dh-dbutton--sm"
                                  >
                                    Explore
                                  </DitherButton>
                                  <DitherButton
                                    quiet
                                    arrow={false}
                                    href={secondaryCta?.href ?? "#"}
                                    target={secondaryCta?.target}
                                    rel={secondaryCta?.rel ?? (secondaryCta?.target === "_blank" ? "noopener noreferrer" : undefined)}
                                    className="dh-dbutton--sm"
                                  >
                                    Free &amp; Pro
                                  </DitherButton>
                                </div>
                              </div>

                              {phonePreviewImage && (
                                <div className="phone-widget rounded-2xl overflow-hidden border border-white/[0.12] bg-[#0b101b] shadow-[0_18px_36px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.12)]">
                                  <div className="h-4 px-2.5 flex items-center justify-between border-b border-white/[0.06] bg-white/[0.025]">
                                    <div className="flex items-center gap-1">
                                      <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                                      <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                                      <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                                    </div>
                                    <span className="text-[7.5px] text-white/45 tracking-wide">{phoneTitle}</span>
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]" />
                                  </div>
                                  <img
                                    src={phonePreviewImage}
                                    alt={phonePreviewAlt}
                                    className="w-full aspect-[16/9] object-cover"
                                  />
                                </div>
                              )}
                            </div>

                            <div className="space-y-2 pb-1">
                              <div className="phone-widget rounded-xl border border-white/[0.09] bg-white/[0.035] px-2.5 py-2 flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 min-w-0">
                                  <div className="relative w-9 h-9 shrink-0 flex items-center justify-center">
                                    <svg className="w-9 h-9" viewBox="0 0 48 48" aria-hidden="true">
                                      <circle cx="24" cy="24" r="19" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4.5" />
                                      <circle className="progress-ring" cx="24" cy="24" r="19" fill="none" stroke="#2563ff" strokeWidth="4.5" />
                                    </svg>
                                    <span className="counter-val absolute text-[10px] font-bold tracking-tight text-white">0</span>
                                  </div>
                                  <div className="min-w-0">
                                    <p className="text-[10.5px] font-semibold text-white truncate leading-tight">{metricLabel}</p>
                                    <p className="text-[8.5px] text-blue-200/60 truncate mt-0.5">{phonePreviewTag}</p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-1 shrink-0">
                                  {phoneFeatures.map((feat, idx) =>
                                    feat.tag ? (
                                      <span key={idx} className="px-1.5 py-0.5 rounded bg-white/[0.05] border border-white/10 text-[7.5px] font-semibold tracking-wider text-blue-200/90">
                                        {feat.tag}
                                      </span>
                                    ) : null
                                  )}
                                </div>
                              </div>

                              <a
                                href={primaryCta?.href ?? "#"}
                                target={primaryCta?.target}
                                rel={primaryCta?.rel ?? (primaryCta?.target === "_blank" ? "noopener noreferrer" : undefined)}
                                className="phone-widget rounded-xl border border-white/[0.09] bg-gradient-to-b from-white/[0.055] to-white/[0.02] px-2.5 py-2 flex items-center justify-between gap-2 hover:border-blue-400/35 transition-colors"
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <div className={cn("dh-phone-swatch w-7 h-7 rounded-lg border border-white/25 shrink-0 shadow-[0_4px_12px_rgba(37,99,255,0.4)]", isForest && "dh-phone-swatch--forest")} />
                                  <div className="min-w-0">
                                    <p className="text-[10.5px] font-semibold text-white truncate leading-tight">Dither &amp; UI Systems</p>
                                    <p className="text-[8.5px] text-neutral-400 truncate mt-0.5">Copy-paste components</p>
                                  </div>
                                </div>
                                <ArrowRight className="w-3.5 h-3.5 text-white/45 shrink-0" aria-hidden="true" />
                              </a>
                            </div>

                            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[110px] h-[4px] bg-white/20 rounded-full shadow-[0_1px_2px_rgba(0,0,0,0.5)]" />
                          </div>
                        </>
                      ) : (
                        <>
                          <div
                            className={cn(
                              "absolute inset-0 pointer-events-none",
                              isForest
                                ? "bg-[radial-gradient(ellipse_at_top,rgba(16,163,106,0.24),transparent_55%)]"
                                : "bg-[radial-gradient(ellipse_at_top,rgba(37,99,255,0.22),transparent_55%)]"
                            )}
                            aria-hidden="true"
                          />

                          <div className="relative w-full h-full pt-11 px-4 pb-6 flex flex-col justify-between">
                            <div>
                              <div className="phone-widget flex justify-between items-center mb-3.5">
                                <div className="flex flex-col">
                                  <span
                                    className={cn(
                                      "text-[9px] uppercase tracking-[0.18em] font-bold mb-0.5",
                                      isForest ? "text-amber-300/90" : "text-blue-300/80"
                                    )}
                                  >
                                    {phoneEyebrow}
                                  </span>
                                  <span className="text-base font-bold tracking-tight text-white drop-shadow-md">{phoneTitle}</span>
                                </div>
                                <div
                                  className={cn(
                                    "w-8 h-8 rounded-full bg-gradient-to-br text-white flex items-center justify-center font-bold text-[11px] border",
                                    isForest
                                      ? "from-emerald-500/30 to-amber-500/15 border-amber-400/40 shadow-[0_0_15px_rgba(212,164,23,0.28)]"
                                      : "from-blue-500/25 to-indigo-500/10 border-blue-400/30 shadow-[0_0_15px_rgba(59,130,246,0.3)]"
                                  )}
                                >
                                  {phoneAvatar}
                                </div>
                              </div>

                              {phonePreviewImage && (
                                <div className="phone-widget widget-depth rounded-2xl overflow-hidden mb-3 relative group">
                                  <img
                                    src={phonePreviewImage}
                                    alt={phonePreviewAlt}
                                    className="w-full aspect-[16/9] object-cover"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-[#050914]/80 via-transparent to-transparent" />
                                  <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between">
                                    <span className="text-[10px] font-semibold tracking-tight text-white/95 drop-shadow">{phoneTitle}</span>
                                    <span
                                      className={cn(
                                        "px-1.5 py-0.5 rounded-full border text-[8px] font-bold uppercase tracking-wider backdrop-blur-sm",
                                        isForest
                                          ? "bg-amber-500/25 border-amber-400/45 text-amber-100"
                                          : "bg-blue-500/30 border-blue-400/40 text-blue-100"
                                      )}
                                    >
                                      {phonePreviewTag}
                                    </span>
                                  </div>
                                </div>
                              )}

                              <div className="phone-widget widget-depth rounded-2xl p-2.5 flex items-center gap-3 mb-2.5">
                                <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
                                  <svg className="w-12 h-12" viewBox="0 0 48 48" aria-hidden="true">
                                    <circle cx="24" cy="24" r="19" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4.5" />
                                    <circle className="progress-ring" cx="24" cy="24" r="19" fill="none" stroke={ringStroke} strokeWidth="4.5" />
                                  </svg>
                                  <span className="counter-val absolute text-xs font-extrabold tracking-tight text-white">0</span>
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]" />
                                    <span className="text-[11px] font-bold text-white truncate">{metricLabel}</span>
                                  </div>
                                  <p
                                    className={cn(
                                      "text-[9px] truncate mt-0.5",
                                      isForest ? "text-emerald-200/70" : "text-blue-200/60"
                                    )}
                                  >
                                    {metricSublabel}
                                  </p>
                                </div>
                              </div>
                            </div>

                            <div className="space-y-2 pb-1">
                              {phoneFeatures.map((feat, idx) => {
                                const accentClasses =
                                  feat.accent === "emerald"
                                    ? "from-emerald-500/25 to-emerald-600/5 border-emerald-400/25 text-emerald-300"
                                    : feat.accent === "indigo"
                                    ? "from-indigo-500/25 to-indigo-600/5 border-indigo-400/25 text-indigo-300"
                                    : isForest
                                    ? "from-amber-500/25 to-amber-600/5 border-amber-400/25 text-amber-300"
                                    : "from-blue-500/25 to-blue-600/5 border-blue-400/25 text-blue-300";
                                return (
                                  <div key={idx} className="phone-widget widget-depth rounded-2xl p-2.5 flex items-center gap-2.5">
                                    <div className={cn("w-8 h-8 rounded-xl bg-gradient-to-br flex items-center justify-center border shadow-inner shrink-0", accentClasses)}>
                                      {feat.icon}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                      <p className="text-[11px] font-semibold text-white truncate leading-tight">{feat.title}</p>
                                      <p className="text-[9px] text-neutral-400 truncate mt-0.5">{feat.subtitle}</p>
                                    </div>
                                    {feat.tag && (
                                      <span className="px-1.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-[8px] font-bold tracking-wider text-neutral-300 shrink-0">
                                        {feat.tag}
                                      </span>
                                    )}
                                  </div>
                                );
                              })}
                            </div>

                            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[110px] h-[4px] bg-white/20 rounded-full shadow-[0_1px_2px_rgba(0,0,0,0.5)]" />
                          </div>
                        </>
                      ))}
                    </div>
                  </div>

                  <div className="floating-badge absolute flex top-10 lg:top-14 left-[-12px] sm:left-[-70px] lg:left-[-135px] floating-ui-badge rounded-xl lg:rounded-2xl p-2.5 lg:p-3.5 items-center gap-3 z-30">
                    <div
                      className={cn(
                        "w-8 h-8 lg:w-10 lg:h-10 rounded-xl bg-gradient-to-br flex items-center justify-center border shadow-[inset_0_1px_1px_rgba(255,255,255,0.25),0_8px_16px_rgba(0,0,0,0.4)] shrink-0",
                        isForest
                          ? "from-emerald-400/25 via-emerald-500/10 to-transparent border-emerald-400/35"
                          : "from-blue-400/25 via-blue-500/10 to-transparent border-blue-400/35"
                      )}
                    >
                      {badges[0].icon}
                    </div>
                    <div>
                      <p className="text-white text-xs lg:text-sm font-bold tracking-tight whitespace-nowrap">{badges[0].title}</p>
                      <p className={cn("text-[10px] lg:text-xs font-medium whitespace-nowrap", isForest ? "text-emerald-100/70" : "text-blue-200/60")}>
                        {badges[0].subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="floating-badge absolute flex bottom-10 lg:bottom-16 right-[-12px] sm:right-[-70px] lg:right-[-135px] floating-ui-badge rounded-xl lg:rounded-2xl p-2.5 lg:p-3.5 items-center gap-3 z-30">
                    <div
                      className={cn(
                        "w-8 h-8 lg:w-10 lg:h-10 rounded-xl bg-gradient-to-br flex items-center justify-center border shadow-[inset_0_1px_1px_rgba(255,255,255,0.25),0_8px_16px_rgba(0,0,0,0.4)] shrink-0",
                        isForest
                          ? "from-amber-400/25 via-yellow-500/10 to-transparent border-amber-400/35"
                          : "from-indigo-400/25 via-purple-500/10 to-transparent border-indigo-400/35"
                      )}
                    >
                      {badges[1].icon}
                    </div>
                    <div>
                      <p className="text-white text-xs lg:text-sm font-bold tracking-tight whitespace-nowrap">{badges[1].title}</p>
                      <p className={cn("text-[10px] lg:text-xs font-medium whitespace-nowrap", isForest ? "text-emerald-100/70" : "text-blue-200/60")}>
                        {badges[1].subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card-left-text gsap-reveal order-3 lg:order-1 flex flex-col justify-center text-center lg:text-left z-20 w-full lg:max-w-none px-4 lg:px-0">
                <h3 className="text-white text-2xl md:text-3xl lg:text-4xl font-bold mb-0 lg:mb-5 tracking-tight">
                  {cardHeading}
                </h3>
                <p
                  className={cn(
                    "hidden md:block text-sm md:text-base lg:text-lg font-normal leading-relaxed mx-auto lg:mx-0 max-w-sm lg:max-w-none",
                    isForest ? "text-[#D2E4DB]" : "text-blue-100/70"
                  )}
                >
                  {cardDescription}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
