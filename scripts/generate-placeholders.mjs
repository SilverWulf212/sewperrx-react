#!/usr/bin/env node
// Generates abyssal-aesthetic SVG placeholder images for /public/images.
// Each is a deep navy field with bioluminescent cyan accents, pseudo-random
// for variety. Users can replace these with real photos by name.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const ABYSS = "#0a1628";
const ABYSS_DEEP = "#060d18";
const SILT = "#1e2a3a";
const BIO = "#5ee7df";
const RUST = "#c2410c";

// Tiny seedable PRNG so each filename gets a stable but unique look
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function placeholderSvg(name, label, w = 1600, h = 1000) {
  const rng = mulberry32(hash(name));
  const cx1 = (rng() * 0.5 + 0.05) * w;
  const cy1 = (rng() * 0.5 + 0.1) * h;
  const cx2 = (rng() * 0.4 + 0.55) * w;
  const cy2 = (rng() * 0.4 + 0.5) * h;
  const r1 = (rng() * 0.3 + 0.3) * w;
  const r2 = (rng() * 0.25 + 0.25) * w;

  // a few floating particles
  const particles = Array.from({ length: 18 }, () => {
    const x = rng() * w;
    const y = rng() * h;
    const r = rng() * 2.4 + 0.4;
    const o = (rng() * 0.5 + 0.2).toFixed(2);
    return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="${BIO}" opacity="${o}"/>`;
  }).join("");

  // a wave path through the middle
  const waveY = h * (0.55 + rng() * 0.2);
  const amp = 18 + rng() * 14;
  const segs = [];
  for (let i = 0; i <= 10; i++) {
    const x = (i / 10) * w;
    const y = waveY + Math.sin(i * 1.4 + rng() * 6) * amp;
    segs.push(`${i === 0 ? "M" : "L"}${x.toFixed(0)},${y.toFixed(0)}`);
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}">
  <defs>
    <radialGradient id="g1-${name}" cx="${(cx1 / w * 100).toFixed(1)}%" cy="${(cy1 / h * 100).toFixed(1)}%" r="60%">
      <stop offset="0%" stop-color="${BIO}" stop-opacity="0.55"/>
      <stop offset="55%" stop-color="${SILT}" stop-opacity="0.0"/>
      <stop offset="100%" stop-color="${ABYSS_DEEP}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g2-${name}" cx="${(cx2 / w * 100).toFixed(1)}%" cy="${(cy2 / h * 100).toFixed(1)}%" r="50%">
      <stop offset="0%" stop-color="${BIO}" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="${ABYSS}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="vignette-${name}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${ABYSS_DEEP}" stop-opacity="0.4"/>
      <stop offset="50%" stop-color="${ABYSS}" stop-opacity="0"/>
      <stop offset="100%" stop-color="${ABYSS_DEEP}" stop-opacity="0.85"/>
    </linearGradient>
    <filter id="grain-${name}" x="0" y="0">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" seed="${(hash(name) % 100)}"/>
      <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.06 0"/>
    </filter>
  </defs>
  <rect width="100%" height="100%" fill="${ABYSS}"/>
  <rect width="100%" height="100%" fill="url(#g1-${name})"/>
  <rect width="100%" height="100%" fill="url(#g2-${name})"/>
  <path d="${segs.join(" ")}" stroke="${BIO}" stroke-opacity="0.22" stroke-width="1.4" fill="none"/>
  <path d="${segs.join(" ")} L${w},${h} L0,${h} Z" fill="${BIO}" fill-opacity="0.04"/>
  ${particles}
  <rect width="100%" height="100%" fill="url(#vignette-${name})"/>
  <rect width="100%" height="100%" filter="url(#grain-${name})"/>
</svg>`;
}

const slots = [
  ["hero-water-poster", "Deep underwater field with light shafts"],
  ["og-default", "Sewper Rx — patented bacteria"],
  ["product-sewper-rx", "Microscopic view of bacterial cultures"],
  ["product-lagoon-master", "Lagoon aerator at work"],
  ["product-lagoon-commander", "Pond mixer in operation"],
  ["product-wet-well-wizard", "Lift station aeration tube"],
  ["product-scout", "Sonar profiling sweep over a lagoon"],
  ["service-liquid-delivery", "Tanker delivering liquid bacteria"],
  ["service-desludge", "Wastewater lagoon overhead"],
  ["service-cafo", "Animal feeding operation lagoon"],
  ["service-grease-trap", "Industrial grease trap"],
  ["service-hydrocarbon", "Oil sheen on contaminated water"],
  ["service-bio-logs", "Microbial cultures in a lab"],
  ["case-study-meridian", "Meridian Mississippi treatment plant"],
  ["case-study-lockport", "Lockport facility overhead"],
  ["about-team", "Wastewater operators in the field"],
  ["service-area-louisiana", "Louisiana bayou wetlands"],
];

const outDir = "/mnt/c/ai/websites/sewperrx-react/public/images";
mkdirSync(outDir, { recursive: true });

for (const [name, label] of slots) {
  const svg = placeholderSvg(name, label);
  writeFileSync(`${outDir}/${name}.svg`, svg);
  console.log(`wrote ${name}.svg`);
}

// Also write a 1x1 transparent grain.png stub (will be overlay reference)
console.log(`\n${slots.length} placeholders generated in ${outDir}`);
