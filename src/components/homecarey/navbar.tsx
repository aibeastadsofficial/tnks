"use client";

import * as React from "react";
import { LayoutDashboard, LogOut, ShoppingCart, User } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { BrandMark } from "./logo";
import { useBookingUI, useSaved } from "./stores";
import { useApp } from "@/components/app/app-context";
import { ROLE_LABEL } from "@/lib/auth-types";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

/**
 * HomeCarey navbar — SOFT NEUMORPHISM DITHER SWEEP NAVBAR
 *
 * Styled in Alice Blue / Ice White (#E6EEF8) with Periwinkle Gray (#C8D4E6)
 * dual-light shadows, Slate Navy (#5A6B82) headings, and Electric Violet
 * (#8E44AD) to Dodger Blue (#4A6CF7) interactive accents:
 *  · hover fills each cell with a left-to-right PIXEL DISSOLVE
 *    (24x6 grid, hash-jittered arrival order)
 *  · ROLLING LABELS (the pair of copies rolls up one line on hover)
 *  · the WORDMARK retracts behind the house mark on scroll, and slides
 *    back out when you hover the logo cell
 *  · CORNER TICKS fly in and the DROP PANEL unrolls (0fr→1fr) under
 *    submenu cells
 *  · the bar STICKS, and ducks away when you scroll down
 *  · on mobile the MENU is a panel that clips open under the bar, the
 *    submenu becomes an accordion, and the burger's outer bars collapse
 *  · ZERO macOS traffic light chrome
 */

/* ── The dissolve engine ────────────────────────────────────────── */

export const PX_COLS = 24;
export const PX_ROWS = 6;
export const PX_CELL_MS = 180;

export function pixelOrder(cols = PX_COLS, rows = PX_ROWS): number[] {
  const out: number[] = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const h = Math.sin(col * 12.9898 + row * 78.233) * 43758.5453;
      const jitter = h - Math.floor(h);
      out.push((col / (cols - 1)) * 0.7 + jitter * 0.3);
    }
  }
  return out;
}

const PX_ORDER = pixelOrder();
const SWEEP_MS = Math.max(0, 650 - PX_CELL_MS);

/* ── Soft Neumorphism Navbar Styles (#E6EEF8 + #C8D4E6) ──────── */

const HCNAV_CSS = `
:root {
  --ink: #5A6B82;
  --paper: #E6EEF8;
  --rule: rgba(200, 212, 230, 0.72);
  --accent: #4A6CF7;
  --accent-hi: #8E44AD;
}

.hcnav-root {
  --hcnav-u: clamp(8.2px, 0.72vw, 11.4px);
  --hcnav-b: max(1px, calc(var(--hcnav-u) * 0.1));
  position: fixed;
  top: 16px;
  left: 4%;
  right: 4%;
  z-index: 100;
  pointer-events: none;
  font-family: var(--font-mono-hc, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
  -webkit-font-smoothing: antialiased;
}

/* ── The bar — soft #E6EEF8 surface with dual #C8D4E6 / #FFFFFF shadows ──── */
.hcnav-bar {
  position: relative;
  display: flex;
  align-items: stretch;
  border-radius: 1.35rem;
  border: 1px solid rgba(255, 255, 255, 0.78);
  background: rgba(230, 238, 248, 0.94);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  box-shadow:
    10px 10px 24px #C8D4E6,
    -10px -10px 24px #FFFFFF;
  transition: transform 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease;
}

.hcnav-bar::before {
  content: "";
  position: absolute;
  inset: 4px;
  z-index: 6;
  border-radius: inherit;
  border: 1px solid rgba(255, 255, 255, 0.55);
  pointer-events: none;
}

.hcnav-root.hcnav-scrolled .hcnav-bar {
  border-color: rgba(255, 255, 255, 0.9);
  box-shadow:
    12px 12px 28px #C8D4E6,
    -12px -12px 28px #FFFFFF;
}
.hcnav-root.hcnav-hidden .hcnav-bar { transform: translateY(-135%); }

/* ── Soft bevel inlay rules ─────────────────────────────────────── */
.hcnav-rule { position: absolute; z-index: 2; pointer-events: none; }
.hcnav-rule-b {
  left: 1rem; right: 1rem; bottom: 0; height: 2px;
  border-radius: 2px;
  background: linear-gradient(90deg, transparent, rgba(142, 68, 173, 0.32), rgba(74, 108, 247, 0.42), transparent);
}
.hcnav-rule-l {
  left: 0; top: 0.55rem; bottom: 0.55rem; width: 1px;
  border-radius: 2px;
  background: linear-gradient(180deg, transparent, rgba(200, 212, 230, 0.85), transparent);
}

/* ── Lead: brand lockup ─────────────────────────────────────────── */
.hcnav-lead {
  flex: none;
  display: flex;
  align-items: center;
  padding: calc(var(--hcnav-u) * 1.2) 0 calc(var(--hcnav-u) * 1.2) calc(var(--hcnav-u) * 1.8);
  pointer-events: auto;
}
.hcnav-logo-in { display: flex; align-items: center; overflow: hidden; }
.hcnav-markbox {
  position: relative;
  z-index: 2;
  display: block;
  flex: none;
  --hcnav-mark: 4.2;
  border-radius: 0.95rem;
}
.hcnav-mark-tile {
  background: #E6EEF8;
  border: 1px solid rgba(255, 255, 255, 0.8);
  box-shadow:
    4px 4px 10px #C8D4E6,
    -4px -4px 10px #FFFFFF;
}
.hcnav-word {
  display: flex;
  flex: none;
  flex-direction: column;
  padding-left: calc(var(--hcnav-u) * 1.1);
  white-space: nowrap;
  text-decoration: none;
  transition: transform 0.4s ease;
}
.hcnav-root.hcnav-scrolled .hcnav-word { transform: translateX(-105%); pointer-events: none; }
.hcnav-logo-in:hover .hcnav-word { transform: translateX(0); pointer-events: auto; }
.hcnav-word-main {
  font-family: var(--font-display, "Helvetica Neue", sans-serif);
  font-size: calc(var(--hcnav-u) * 2.3);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.02em;
  color: #5A6B82;
}
.hcnav-word-carey {
  background: linear-gradient(110deg, #8E44AD, #4A6CF7);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.hcnav-word-tag {
  display: none;
  margin-top: calc(var(--hcnav-u) * 0.5);
  font-size: calc(var(--hcnav-u) * 0.95);
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  line-height: 1;
  color: #8FA0B5;
}
@media (min-width: 1280px) { .hcnav-word-tag { display: block; } }

/* ── Nav: cell grid ─────────────────────────────────────────────── */
.hcnav-nav {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  margin-left: calc(var(--hcnav-u) * 0.5);
  pointer-events: auto;
}
.hcnav-menu { display: flex; width: 100%; }
.hcnav-item-wrap { position: relative; flex: 1 1 0; min-width: 0; }
.hcnav-cta-wrap { flex: 0 0 auto; }

/* ── A cell ─────────────────────────────────────────────────────── */
.hcnav-fill {
  position: relative;
  z-index: 0;
  display: flex;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: calc(var(--hcnav-u) * 1.3) calc(var(--hcnav-u) * 1.1);
  border: 0;
  border-radius: 0;
  background: none;
  color: #5A6B82;
  font: inherit;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  overflow: hidden;
  transition: color 0.3s cubic-bezier(0.625, 0.05, 0, 1), box-shadow 0.3s ease;
}
.hcnav-fill:hover, .hcnav-fill:focus-visible { color: #FFFFFF; }
.hcnav-fill:focus-visible {
  outline: 2px solid #4A6CF7;
  outline-offset: -2px;
  z-index: 4;
}

/* The dither sweep dissolve grid (24x6) */
.hcnav-px {
  position: absolute;
  z-index: 0;
  top: calc(var(--hcnav-b) * -1);
  left: calc(var(--hcnav-b) * -1);
  height: calc(100% + var(--hcnav-b) * 2);
  aspect-ratio: 24 / 6;
  min-width: calc(100% + var(--hcnav-b) * 2);
  display: grid;
  grid-template-columns: repeat(24, 1fr);
  grid-template-rows: repeat(6, 1fr);
  pointer-events: none;
}
.hcnav-px i {
  display: block;
  background-color: var(--hcnav-pxfill, #4A6CF7);
  opacity: 0;
  transition: opacity var(--hcnav-cell, 180ms) linear var(--hcnav-d);
}
.hcnav-fill:hover .hcnav-px i,
.hcnav-fill:focus-visible .hcnav-px i,
.hcnav-open > .hcnav-fill .hcnav-px i { opacity: 1; }

/* ── Rolling label ──────────────────────────────────────────────── */
.hcnav-label {
  position: relative;
  z-index: 3;
  flex: 1;
  align-self: center;
  display: grid;
  overflow: hidden;
}
.hcnav-label span {
  grid-area: 1 / 1;
  font-size: calc(var(--hcnav-u) * 1.35);
  line-height: 1.4;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  white-space: nowrap;
  transition: transform 0.48s cubic-bezier(0.625, 0.05, 0, 1), color 0.3s ease;
}
.hcnav-label span + span { transform: translateY(100%); color: #FFFFFF; }
.hcnav-fill:hover .hcnav-label span,
.hcnav-fill:focus-visible .hcnav-label span,
.hcnav-open > .hcnav-fill .hcnav-label span { transform: translateY(-100%); }
.hcnav-fill:hover .hcnav-label span + span,
.hcnav-fill:focus-visible .hcnav-label span + span,
.hcnav-open > .hcnav-fill .hcnav-label span + span { transform: translateY(0); }

/* ── Active Section — recessed neumorphic well ─────────────────── */
.hcnav-item-active > .hcnav-fill {
  background: #E6EEF8;
  box-shadow:
    inset 4px 4px 9px #C8D4E6,
    inset -4px -4px 9px #FFFFFF,
    inset 0 -2px 0 #4A6CF7;
}
.hcnav-item-active > .hcnav-fill .hcnav-label span { color: #4A6CF7; font-weight: 800; }
.hcnav-item-active > .hcnav-fill:hover .hcnav-label span + span { color: #FFFFFF; }

/* ── Corner ticks on dropdown cells ─────────────────────────────── */
.hcnav-tick {
  position: absolute;
  z-index: 2;
  width: calc(var(--hcnav-u) * 0.6);
  right: calc(var(--hcnav-u) * 0.6);
  color: #8FA0B5;
  transition: transform 0.5s cubic-bezier(0.23, 1, 0.32, 1), color 0.3s ease;
}
.hcnav-tick svg { display: block; width: 100%; height: auto; }
.hcnav-tick-t { top: calc(var(--hcnav-u) * 0.6); transform: translate(calc(100% + var(--hcnav-u) * 1.2), calc(-100% - var(--hcnav-u) * 1.2)); }
.hcnav-tick-b { bottom: calc(var(--hcnav-u) * 0.6); }
.hcnav-open .hcnav-tick-t { transform: translate(0, 0); color: #FFFFFF; }
.hcnav-open .hcnav-tick-b { transform: translate(calc(100% + var(--hcnav-u) * 1.2), calc(100% + var(--hcnav-u) * 1.2)); color: #FFFFFF; }

/* ── Drop panel — Neumorphic #E6EEF8 sheet ──────────────────────── */
.hcnav-drop {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  z-index: 7;
  display: grid;
  grid-template-rows: 0fr;
  grid-template-columns: 1fr;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.4s ease, grid-template-rows 0.4s ease;
}
.hcnav-drop-in {
  min-width: calc(var(--hcnav-u) * 26.4);
  width: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.82);
  border-radius: 1.1rem;
  background: #E6EEF8;
  box-shadow:
    12px 12px 26px #C8D4E6,
    -10px -10px 24px #FFFFFF;
}
.hcnav-drop .hcnav-fill {
  color: #5A6B82;
  --hcnav-pxfill: #4A6CF7;
}
.hcnav-drop .hcnav-fill:hover { color: #FFFFFF; }
.hcnav-drop-item { border-bottom: 1px solid rgba(200, 212, 230, 0.65); }
.hcnav-drop-item:last-child { border-bottom: 0; }

/* ── CTA cell — Electric Violet to Dodger Blue ──────────────────── */
.hcnav-cta-wrap {
  --hcnav-pxfill: #8E44AD;
}
.hcnav-cta-wrap .hcnav-fill {
  color: #8E44AD;
  font-weight: 800;
  padding: calc(var(--hcnav-u) * 1.3) calc(var(--hcnav-u) * 1.2);
}
.hcnav-cta-wrap .hcnav-fill:hover {
  color: #FFFFFF;
}
.hcnav-arrow {
  position: relative;
  z-index: 3;
  align-self: center;
  flex: none;
  width: calc(var(--hcnav-u) * 1.9);
  overflow: hidden;
  margin-left: 0.5rem;
}
.hcnav-arrow svg { display: block; width: 100%; height: auto; }
.hcnav-arrow span { display: block; transition: transform 0.48s cubic-bezier(0.625, 0.05, 0, 1); }
.hcnav-arrow span + span { position: absolute; inset: 0; transform: translateX(-100%); }
.hcnav-fill:hover .hcnav-arrow span,
.hcnav-fill:focus-visible .hcnav-arrow span { transform: translateX(100%); }
.hcnav-fill:hover .hcnav-arrow span + span,
.hcnav-fill:focus-visible .hcnav-arrow span + span { transform: translateX(0); }

/* ── Actions: neumorphic circular buttons & phone readout ───────── */
.hcnav-actions {
  flex: none;
  display: flex;
  align-items: center;
  gap: calc(var(--hcnav-u) * 0.9);
  padding-right: calc(var(--hcnav-u) * 1.6);
  pointer-events: auto;
}
.hcnav-phone {
  display: none;
  align-items: center;
  gap: 0.55em;
  padding: 0 calc(var(--hcnav-u) * 0.5);
  text-decoration: none;
  color: #5A6B82;
  font-size: calc(var(--hcnav-u) * 1.12);
  font-weight: 700;
  letter-spacing: 0.05em;
  transition: color 0.25s ease;
}
.hcnav-phone:hover {
  color: #4A6CF7;
}
@media (min-width: 1536px) { .hcnav-phone { display: inline-flex; } }

.hcnav-brassbtn {
  position: relative;
  flex: none;
  width: 2.75rem;
  height: 2.75rem;
  display: grid;
  place-items: center;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.78);
  background: linear-gradient(145deg, #EDF3FC, #DCE6F4);
  box-shadow:
    5px 5px 12px #C8D4E6,
    -5px -5px 12px #FFFFFF;
  color: #5A6B82;
  cursor: pointer;
  transition: transform 0.18s ease, box-shadow 0.2s ease, color 0.2s ease;
}
.hcnav-brassbtn:hover {
  transform: translateY(-1px);
  color: #4A6CF7;
  box-shadow:
    7px 7px 15px #C8D4E6,
    -7px -7px 15px #FFFFFF;
}
.hcnav-brassbtn:active {
  transform: scale(0.95);
  box-shadow:
    inset 4px 4px 8px #C8D4E6,
    inset -4px -4px 8px #FFFFFF;
}
.hcnav-avatar {
  font-family: var(--font-display, sans-serif);
  font-size: 1.05rem;
  font-weight: 800;
  color: #4A6CF7;
}
.hcnav-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  display: grid;
  place-items: center;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 700;
  background: #E6EEF8;
  color: #5A6B82;
  border: 1px solid #FFFFFF;
  box-shadow:
    2px 2px 5px #C8D4E6,
    -2px -2px 5px #FFFFFF;
}
.hcnav-brassbtn[data-on="true"] .hcnav-badge {
  background: linear-gradient(135deg, #8E44AD, #4A6CF7);
  color: #FFFFFF;
  border-color: #FFFFFF;
}

/* ── Mobile Burger ──────────────────────────────────────────────── */
.hcnav-burger { display: none; }
.hcnav-burger-ic {
  position: absolute;
  right: calc(var(--hcnav-u) * 1.6);
  display: flex;
  flex-direction: column;
  gap: calc(var(--hcnav-u) * 0.22);
  width: calc(var(--hcnav-u) * 1.5);
}
.hcnav-burger-ic b {
  display: block;
  width: 100%;
  height: 2px;
  background-color: #4A6CF7;
  transform-origin: 50%;
  transition: transform 0.4s ease;
}

/* ── Desktop: hover reveals dropdown ────────────────────────────── */
@media (min-width: 992px) {
  .hcnav-item-wrap:hover .hcnav-drop,
  .hcnav-item-wrap:focus-within .hcnav-drop {
    grid-template-rows: 1fr;
    opacity: 1;
    pointer-events: auto;
  }
  .hcnav-item-wrap:hover .hcnav-tick-t,
  .hcnav-item-wrap:focus-within .hcnav-tick-t { transform: translate(0, 0); color: #FFFFFF; }
  .hcnav-item-wrap:hover .hcnav-tick-b,
  .hcnav-item-wrap:focus-within .hcnav-tick-b {
    transform: translate(calc(100% + var(--hcnav-u) * 1.2), calc(100% + var(--hcnav-u) * 1.2));
    color: #FFFFFF;
  }
}

/* ── Mobile Drawer ──────────────────────────────────────────────── */
@media (max-width: 991px) {
  .hcnav-root { --hcnav-u: clamp(8.4px, 1.199vw, 12px); top: 12px; }
  .hcnav-only-mobile { display: block; }
  .hcnav-lead { padding-left: calc(var(--hcnav-u) * 1.2); }
  .hcnav-nav { margin-left: calc(var(--hcnav-u) * -0.8); }
  .hcnav-burger {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;
    height: 100%;
    margin: 0;
    padding: calc(var(--hcnav-u) * 1.2);
    border: 0;
    background: none;
    color: #5A6B82;
    font: inherit;
    font-size: calc(var(--hcnav-u) * 1.35);
    line-height: 1.4;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    cursor: pointer;
  }
  .hcnav-burger.hcnav-on .hcnav-burger-ic b:first-child,
  .hcnav-burger.hcnav-on .hcnav-burger-ic b:last-child { transform: scaleX(0); }

  .hcnav-menu {
    position: absolute;
    top: calc(100% + 6px);
    left: 0;
    right: 0;
    flex-direction: column;
    width: auto;
    max-height: calc(100svh - 6rem);
    overflow-y: auto;
    border: 1px solid rgba(255, 255, 255, 0.85);
    border-radius: 1.25rem;
    background: #E6EEF8;
    box-shadow:
      12px 12px 26px #C8D4E6,
      -10px -10px 24px #FFFFFF;
    clip-path: inset(0 0 100%);
    pointer-events: none;
    transition: clip-path 0.4s ease;
  }
  .hcnav-menu.hcnav-on { clip-path: inset(0); pointer-events: auto; }
  .hcnav-menu .hcnav-fill {
    padding: calc(var(--hcnav-u) * 1.5) calc(var(--hcnav-u) * 1.6);
    color: #5A6B82;
    --hcnav-pxfill: #4A6CF7;
    border-bottom: 1px solid rgba(200, 212, 230, 0.65);
  }
  .hcnav-menu .hcnav-item-active > .hcnav-fill {
    background: #DCE6F4;
  }
  .hcnav-menu .hcnav-item-active > .hcnav-fill .hcnav-label span { color: #4A6CF7; }
  .hcnav-item-wrap { flex: 0 auto; }
  .hcnav-item-wrap > .hcnav-rule-l { display: none; }
  .hcnav-tick { display: none; }
  .hcnav-drop {
    position: static;
    opacity: 1;
    pointer-events: auto;
    grid-template-rows: 0fr;
    background: #DCE6F4;
    transition: grid-template-rows 0.4s ease;
  }
  .hcnav-open > .hcnav-drop { grid-template-rows: 1fr; }
  .hcnav-drop-in {
    min-width: auto;
    border: 0;
    border-radius: 0;
    background: none;
    box-shadow: none;
  }
  .hcnav-drop .hcnav-fill { border-bottom: 1px solid rgba(200, 212, 230, 0.55); padding-left: 2rem; }
  .hcnav-panel-sep {
    height: 1px;
    margin: calc(var(--hcnav-u) * 0.6) calc(var(--hcnav-u) * 1.4);
    background: linear-gradient(90deg, transparent, rgba(200, 212, 230, 0.9), transparent);
  }
  .hcnav-menu .hcnav-cta-wrap .hcnav-fill {
    color: #8E44AD;
    --hcnav-pxfill: #8E44AD;
    padding: calc(var(--hcnav-u) * 1.5) calc(var(--hcnav-u) * 1.6);
  }
}
@media (min-width: 992px) { .hcnav-only-mobile { display: none !important; } }

@media (max-width: 767px) {
  .hcnav-root { --hcnav-u: clamp(9px, 2.5445vw, 14px); }
  .hcnav-markbox { --hcnav-mark: 2.9; }
  .hcnav-word-main { font-size: calc(var(--hcnav-u) * 2); }
}

@media (prefers-reduced-motion: reduce) {
  .hcnav-px i { transition-delay: 0s; transition-duration: 0.12s; }
  .hcnav-bar, .hcnav-word, .hcnav-tick, .hcnav-drop, .hcnav-menu,
  .hcnav-label span, .hcnav-arrow span { transition-duration: 0.01ms; }
}
`;

function Tick({ variant }: { variant: "t" | "b" }) {
  return (
    <span className={"hcnav-tick hcnav-tick-" + variant} aria-hidden="true">
      <svg viewBox="0 0 7 7" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 6.5V0.5H0" stroke="currentColor" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M11.875 14.375L16.25 9.93818L11.875 5.625M16.25 9.93818H2.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function Pixels() {
  return (
    <span className="hcnav-px" aria-hidden="true">
      {PX_ORDER.map((t, i) => (
        <i key={i} style={{ ["--hcnav-d" as string]: Math.round(t * SWEEP_MS) + "ms" } as React.CSSProperties} />
      ))}
    </span>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="hcnav-label">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

/* ── Nav data ─────────────────────────────────────────────────────── */

const SERVICE_CELLS = [
  { label: "HVAC & Climate", href: "#services" },
  { label: "Electrical & Smart Grid", href: "#services" },
  { label: "White-Glove Sanitization", href: "#services" },
  { label: "Plumbing & Hydronics", href: "#services" },
  { label: "Millwork & Fine Stone", href: "#services" },
  { label: "Pool, Spa & Grounds", href: "#services" },
];

const DESKTOP_CELLS: NavCell[] = [
  { label: "Services", id: "services", children: SERVICE_CELLS },
  { label: "How It Works", id: "how-it-works", href: "#how-it-works" },
  { label: "About Us", id: "about", href: "#about" },
  { label: "Contact", id: "contact", href: "#contact" },
  { label: "Book Online", id: "booking", href: "#booking" },
];

const SPY_IDS = ["home", "services", "how-it-works", "about", "contact", "booking"];

type NavCell = {
  label: string;
  id: string;
  href?: string;
  children?: { label: string; href: string }[];
};

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [openItem, setOpenItem] = React.useState<number | null>(null);
  const [active, setActive] = React.useState("home");
  const openBooking = useBookingUI((s) => s.openBooking);
  const savedCount = useSaved((s) => s.saved.length);
  const filterActive = useSaved((s) => s.filterActive);
  const toggleFilter = useSaved((s) => s.toggleFilter);
  const { toast } = useToast();
  const { user, goToDashboard, navigate, logout } = useApp();

  React.useEffect(() => {
    let last = window.scrollY;
    const onScroll = (e?: Event) => {
      const el = e && (e.target as HTMLElement | null);
      const y = el && el !== (document as unknown as HTMLElement) ? el.scrollTop : window.scrollY;
      setScrolled(y > 8);
      setHidden(y > 120 && y > last && !menuOpen);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    return () => window.removeEventListener("scroll", onScroll, { capture: true });
  }, [menuOpen]);

  React.useEffect(() => {
    const sections = SPY_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-38% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    if (openItem === null && !menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (openItem !== null) setOpenItem(null);
      else setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openItem, menuOpen]);

  const handleCartClick = () => {
    if (savedCount === 0) {
      toast({
        title: "No saved services yet",
        description: "Bookmark a bespoke specialty to keep it at hand.",
      });
      return;
    }
    toggleFilter();
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };

  const closeMenu = () => setMenuOpen(false);

  const rootClass = cn(
    "hcnav-root",
    scrolled && "hcnav-scrolled",
    hidden && "hcnav-hidden"
  );

  const renderLinkCell = (
    cell: { label: string; href: string; id?: string },
    key: string,
    wrapClassName?: string
  ) => (
    <div key={key} className={cn("hcnav-item-wrap", cell.id === active && "hcnav-item-active", wrapClassName)}>
      <span className="hcnav-rule hcnav-rule-l" />
      <a className="hcnav-fill" href={cell.href} aria-current={cell.id === active ? "true" : undefined}>
        <Pixels />
        <Label>{cell.label}</Label>
      </a>
    </div>
  );

  return (
    <>
      <style>{HCNAV_CSS}</style>
      <header className={rootClass} id="navbar">
        <div className="hcnav-bar">
          <span className="hcnav-rule hcnav-rule-b" />

          {/* ── Brand lockup (Zero macOS traffic lights) ── */}
          <div className="hcnav-lead">
            <div className="hcnav-logo-in">
              <a className="hcnav-markbox" href="#home" aria-label="HomeCarey — back to top">
                <BrandMark
                  animated
                  tileClassName="hcnav-mark-tile"
                  style={{
                    width: "calc(var(--hcnav-u) * var(--hcnav-mark))",
                    height: "calc(var(--hcnav-u) * var(--hcnav-mark))",
                  }}
                />
              </a>
              <a className="hcnav-word" href="#home" tabIndex={-1} aria-hidden="true">
                <span className="hcnav-word-main">
                  HOME<span className="hcnav-word-carey">CAREY</span>
                </span>
                <span className="hcnav-word-tag">Your Trusted Home Companion.</span>
              </a>
            </div>
          </div>

          {/* ── Nav — ruled cells with Dither Sweep pixel dissolve ── */}
          <nav aria-label="Primary" className="hcnav-nav" id="navLinks">
            <button
              type="button"
              className={cn("hcnav-burger", menuOpen && "hcnav-on")}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              id="menuToggle"
            >
              <span className="hcnav-rule hcnav-rule-l" />
              Menu
              <span className="hcnav-burger-ic" aria-hidden="true">
                <b />
                <b />
                <b />
              </span>
            </button>

            <div className={cn("hcnav-menu", menuOpen && "hcnav-on")}>
              {renderLinkCell({ label: "Home", href: "#home", id: "home" }, "home", "hcnav-only-mobile")}

              {DESKTOP_CELLS.map((cell, i) => {
                const hasKids = !!cell.children?.length;
                const open = openItem === i;
                const isActive = "id" in cell && cell.id === active;
                return (
                  <div
                    key={cell.label}
                    className={cn("hcnav-item-wrap", open && "hcnav-open", isActive && "hcnav-item-active")}
                  >
                    <span className="hcnav-rule hcnav-rule-l" />
                    {hasKids ? (
                      <button
                        type="button"
                        className="hcnav-fill"
                        aria-expanded={open}
                        onClick={() => setOpenItem(open ? null : i)}
                      >
                        <Pixels />
                        <Label>{cell.label}</Label>
                        <Tick variant="t" />
                        <Tick variant="b" />
                      </button>
                    ) : (
                      <a
                        className="hcnav-fill"
                        href={cell.href}
                        aria-current={isActive ? "true" : undefined}
                      >
                        <Pixels />
                        <Label>{cell.label}</Label>
                      </a>
                    )}

                    {cell.children?.length ? (
                      <div className="hcnav-drop">
                        <div className="hcnav-drop-in">
                          {cell.children.map((kid) => (
                            <a key={kid.label} className="hcnav-fill hcnav-drop-item" href={kid.href}>
                              <Pixels />
                              <Label>{kid.label}</Label>
                            </a>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              })}

              {/* ── CTA — Electric Violet (#8E44AD) cell with rolling arrow ── */}
              <div className="hcnav-item-wrap hcnav-cta-wrap">
                <span className="hcnav-rule hcnav-rule-l" />
                <button
                  type="button"
                  className="hcnav-fill"
                  onClick={() => {
                    closeMenu();
                    openBooking();
                  }}
                >
                  <Pixels />
                  <Label>Book Service</Label>
                  <span className="hcnav-arrow" aria-hidden="true">
                    <span>
                      <Arrow />
                    </span>
                    <span>
                      <Arrow />
                    </span>
                  </span>
                </button>
              </div>

              {/* ── Mobile-only account & dispatch ── */}
              <div className="hcnav-panel-sep hcnav-only-mobile" aria-hidden="true" />
              {user ? (
                <>
                  <div className="hcnav-item-wrap hcnav-only-mobile">
                    <span className="hcnav-rule hcnav-rule-l" />
                    <button
                      type="button"
                      className="hcnav-fill"
                      onClick={() => {
                        closeMenu();
                        goToDashboard();
                      }}
                    >
                      <Pixels />
                      <Label>{ROLE_LABEL[user.role]} Dashboard</Label>
                    </button>
                  </div>
                  <div className="hcnav-item-wrap hcnav-only-mobile">
                    <span className="hcnav-rule hcnav-rule-l" />
                    <button
                      type="button"
                      className="hcnav-fill"
                      onClick={() => {
                        closeMenu();
                        void logout();
                        toast({
                          title: "Signed out",
                          description: "Your residence profile remains securely saved.",
                        });
                      }}
                    >
                      <Pixels />
                      <Label>Sign Out</Label>
                    </button>
                  </div>
                </>
              ) : (
                <div className="hcnav-item-wrap hcnav-only-mobile">
                  <span className="hcnav-rule hcnav-rule-l" />
                  <button
                    type="button"
                    className="hcnav-fill"
                    onClick={() => {
                      closeMenu();
                      navigate("auth");
                    }}
                  >
                    <Pixels />
                    <Label>Sign In / Sign Up</Label>
                  </button>
                </div>
              )}
              <div className="hcnav-item-wrap hcnav-only-mobile">
                <span className="hcnav-rule hcnav-rule-l" />
                <a className="hcnav-fill" href="tel:+1800427391">
                  <Pixels />
                  <Label>24/7 · +1 (800) 427-391</Label>
                </a>
              </div>
            </div>
          </nav>

          {/* ── Actions: dispatch chip · saved cart · account ── */}
          <div className="hcnav-actions">
            <a href="tel:+1800427391" className="hcnav-phone">
              <span
                className="animate-pulse-dot inline-block size-1.5 shrink-0 rounded-full bg-[#00A8E8]"
                aria-hidden="true"
              />
              24/7 · +1 (800) 427-391
            </a>

            {/* Saved services cart */}
            <button
              type="button"
              onClick={handleCartClick}
              aria-label={`Saved services (${savedCount})${filterActive ? ", filter active" : ""}`}
              aria-pressed={filterActive}
              data-on={filterActive ? "true" : "false"}
              className="hcnav-brassbtn"
            >
              <ShoppingCart className="size-[20px]" strokeWidth={2.2} aria-hidden="true" />
              <span aria-hidden="true" className="hcnav-badge">
                {savedCount}
              </span>
            </button>

            {/* User account disc */}
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    aria-label={`Account menu — ${user.name}`}
                    className="hcnav-brassbtn hcnav-avatar"
                  >
                    {user.name.trim().charAt(0).toUpperCase()}
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 rounded-2xl border-line">
                  <DropdownMenuLabel className="flex flex-col gap-0.5">
                    <span className="truncate text-sm font-semibold text-ink">{user.name}</span>
                    <span className="truncate text-[11px] font-normal text-off-blue">
                      {user.email} · {ROLE_LABEL[user.role]}
                    </span>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-line" />
                  <DropdownMenuItem
                    onClick={goToDashboard}
                    className="gap-2 rounded-xl text-[13px] font-medium focus:bg-[#DCE6F4] focus:text-[#4A6CF7]"
                  >
                    <LayoutDashboard className="size-4 text-brand" aria-hidden="true" />
                    Open {ROLE_LABEL[user.role]} Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => {
                      void logout();
                      toast({
                        title: "Signed out",
                        description: "Your residence profile remains securely saved.",
                      });
                    }}
                    className="gap-2 rounded-xl text-[13px] font-medium text-destructive focus:bg-destructive/20"
                  >
                    <LogOut className="size-4 text-destructive" aria-hidden="true" />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <button
                type="button"
                onClick={() => navigate("auth")}
                aria-label="Sign in or create your customer account"
                data-cursor-label="SIGN IN"
                className="hcnav-brassbtn"
              >
                <User className="size-[19px]" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
