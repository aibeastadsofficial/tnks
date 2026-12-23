"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import {
  BRAND,
  VIDEO_STORY_POINTS,
  type Language,
} from "@/data/sampurna-data";
import { playTactileClick } from "@/lib/tactile-sfx";

interface MediaShowcaseSectionProps {
  lang: Language;
  sfxEnabled: boolean;
}

const SPEEDS = [1, 1.25, 1.5];

export function MediaShowcaseSection({
  lang,
  sfxEnabled,
}: MediaShowcaseSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState("0:00");
  const [duration, setDuration] = useState("0:00");
  const [speedIdx, setSpeedIdx] = useState(0);
  const [posterOpen, setPosterOpen] = useState(false);

  const fmtTime = (sec: number) => {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (sfxEnabled) playTactileClick("switch");
    if (vid.paused) {
      void vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (sfxEnabled) playTactileClick("switch");
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const cycleSpeed = () => {
    const vid = videoRef.current;
    const nextIdx = (speedIdx + 1) % SPEEDS.length;
    setSpeedIdx(nextIdx);
    if (vid) vid.playbackRate = SPEEDS[nextIdx];
    if (sfxEnabled) playTactileClick("switch");
  };

  const handleSeek = (val: number) => {
    const vid = videoRef.current;
    if (!vid || !Number.isFinite(vid.duration) || vid.duration === 0) return;
    vid.currentTime = (val / 100) * vid.duration;
    setProgress(val);
  };

  return (
    <section id="media" className="py-16 sm:py-22 relative">
      <div className="sp-hazard-stripe mb-14" aria-hidden="true" />

      <div className="sampurna-container">
        <div className="grid gap-10 lg:grid-cols-12 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <span className="inline-flex w-fit items-center gap-2 font-mono text-[11px] font-black uppercase tracking-widest bg-[#facc15] text-[#0b0f19] px-3 py-1.5 rounded-md border-2 border-[#0b0f19] shadow-[3px_3px_0_#0b0f19]">
              <span>[02]</span>
              <span>
                {lang === "en"
                  ? "Official Video & Poster"
                  : "అధికారిక వీడియో & పోస్టర్"}
              </span>
            </span>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-black leading-[1.08] tracking-tight text-[var(--sp-ink)]">
              {lang === "en"
                ? "Watch Sampurna’s Hi-Tech Cleaning in Action"
                : "మా హైటెక్ సెప్టిక్ ట్యాంక్ క్లీనింగ్‌ను వీడియోలో చూడండి"}
            </h2>

            <p className="text-base font-medium text-[var(--sp-muted)] leading-relaxed">
              {lang === "en"
                ? "Real promo footage and the official Telugu service poster showcasing our red-and-yellow vacuum tanker, 10-minute emergency promise, and direct Hyderabad hotlines."
                : "సంపూర్ణ సెప్టిక్ ట్యాంక్ అధికారిక తెలుగు ప్రోమో వీడియోను చూడండి. మా హైటెక్ వాక్యూమ్ ట్యాంకర్, 10 నిమిషాల్లో అత్యవసర క్లీనింగ్ మరియు హైదరాబాద్ సంప్రదింపు నంబర్లతో కూడిన పోస్టర్ ఇక్కడ ఉంది."}
            </p>

            {/* Neumorphic checklist well */}
            <ul className="sp-well p-4 sm:p-5 space-y-3">
              {VIDEO_STORY_POINTS.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-[15px] font-bold text-[var(--sp-ink)]"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#16a34a] mt-0.5" />
                  <span>{point[lang]}</span>
                </li>
              ))}
            </ul>

            {/* Brand Plate */}
            <div className="sp-yellow-plate p-4 sm:p-5">
              <p className="font-mono text-[10px] font-black uppercase tracking-widest text-[#991b1b]">
                {lang === "en" ? "OFFICIAL BRAND PROMISE" : "మా నినాదం"}
              </p>
              <p className="mt-1 font-display text-lg sm:text-xl font-black text-[#0b0f19]">
                “{BRAND.tagline[lang]}”
              </p>
              <p className="mt-0.5 text-sm font-bold text-[#0b0f19]/80">
                {lang === "en" ? BRAND.tagline.te : BRAND.tagline.en}
              </p>
            </div>
          </div>

          {/* Right Media Deck: Rugged Field Monitor + Blueprint Poster Card */}
          <div className="lg:col-span-7 grid gap-6 sm:grid-cols-2 items-stretch">
            {/* Video Player Chassis (Skeuomorphic Field Monitor) */}
            <div className="sp-steel-panel p-3.5 sm:p-4 flex flex-col">
              <span className="sp-rivet !absolute top-2 left-2" aria-hidden="true" />
              <span className="sp-rivet !absolute top-2 right-2" aria-hidden="true" />

              <div className="flex items-center justify-between gap-2 px-3 pb-2.5">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-black uppercase tracking-wider text-sky-200">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isPlaying ? "bg-[#dc2626] animate-pulse" : "bg-[#facc15]"
                    }`}
                  />
                  {lang === "en" ? "PROMO REEL // TE" : "ప్రోమో వీడియో"}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={cycleSpeed}
                    className="rounded bg-white/10 hover:bg-white/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#facc15] border border-white/15"
                    aria-label="Change playback speed"
                  >
                    {SPEEDS[speedIdx]}x
                  </button>
                  <button
                    type="button"
                    onClick={toggleMute}
                    className="inline-flex items-center gap-1 rounded bg-white/10 hover:bg-white/20 px-2 py-0.5 font-mono text-[10px] font-bold text-white border border-white/15"
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                  >
                    {isMuted ? (
                      <VolumeX className="h-3 w-3" />
                    ) : (
                      <Volume2 className="h-3 w-3" />
                    )}
                  </button>
                </div>
              </div>

              {/* CRT/OLED Bezel Screen */}
              <div className="relative flex-1 overflow-hidden rounded-xl bg-black aspect-[9/16] border-2 border-slate-700 shadow-[inset_0_0_24px_rgba(0,0,0,0.85)]">
                <video
                  ref={videoRef}
                  src="/videos/sampurna.mp4"
                  poster="/images/sampurna/poster.jpg"
                  playsInline
                  preload="metadata"
                  onLoadedMetadata={(e) => {
                    if (Number.isFinite(e.currentTarget.duration)) {
                      setDuration(fmtTime(e.currentTarget.duration));
                    }
                  }}
                  onDurationChange={(e) => {
                    if (Number.isFinite(e.currentTarget.duration)) {
                      setDuration(fmtTime(e.currentTarget.duration));
                    }
                  }}
                  onTimeUpdate={(e) => {
                    const vid = e.currentTarget;
                    setCurrentTime(fmtTime(vid.currentTime));
                    if (Number.isFinite(vid.duration) && vid.duration > 0) {
                      setDuration(fmtTime(vid.duration));
                      setProgress((vid.currentTime / vid.duration) * 100);
                    }
                  }}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                  className="h-full w-full object-cover"
                  onClick={togglePlay}
                />

                {!isPlaying && (
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label="Play Sampurna Septic Tank promo video"
                    className="group absolute inset-0 flex items-center justify-center bg-[#07192d]/35 hover:bg-[#07192d]/20 transition-colors"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#facc15] text-[#0b0f19] border-[3px] border-[#0b0f19] shadow-[4px_4px_0_#0b0f19] transition-transform group-hover:scale-110">
                      <Play className="h-7 w-7 fill-current ml-1" />
                    </span>
                  </button>
                )}
              </div>

              {/* Scrubber & Hardware Transport Deck */}
              <div className="mt-3 space-y-2 px-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-sky-300 tabular-nums w-8">
                    {currentTime}
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={0.5}
                    value={progress}
                    onChange={(e) => handleSeek(Number(e.target.value))}
                    aria-label="Seek video timeline"
                    className="flex-1 h-2 accent-[#facc15] cursor-pointer"
                  />
                  <span className="font-mono text-[10px] text-slate-400 tabular-nums w-8 text-right">
                    {duration}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={togglePlay}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#facc15] hover:bg-[#fde047] text-[#0b0f19] py-2.5 text-xs font-black uppercase tracking-wider border-2 border-[#0b0f19] transition-colors"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5 fill-current" />
                      <span>{lang === "en" ? "Pause Reel" : "వీడియో ఆపండి"}</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>
                        {lang === "en" ? "Play Promo Video" : "వీడియో ప్లే చేయండి"}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Official Poster Framed Deck */}
            <div className="sp-card p-3.5 sm:p-4 flex flex-col">
              <span className="sp-rivet !absolute top-2 left-2" aria-hidden="true" />
              <span className="sp-rivet !absolute top-2 right-2" aria-hidden="true" />

              <div className="flex items-center justify-between gap-2 px-3 pb-2.5">
                <span className="font-mono text-[10px] font-black uppercase tracking-wider text-[var(--sp-ink)]">
                  {lang === "en" ? "POSTER // ARCHIVE" : "అధికారిక పోస్టర్"}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    if (sfxEnabled) playTactileClick("switch");
                    setPosterOpen(true);
                  }}
                  className="inline-flex items-center gap-1 rounded bg-[#0b0f19] text-[#facc15] px-2 py-0.5 font-mono text-[10px] font-bold"
                >
                  <Maximize2 className="h-3 w-3" />
                  <span>ZOOM</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (sfxEnabled) playTactileClick("switch");
                  setPosterOpen(true);
                }}
                className="group relative flex-1 overflow-hidden rounded-xl bg-[#0a2540] aspect-[9/16] cursor-zoom-in border-2 border-[#0b0f19]"
                aria-label="Open full-size Sampurna Septic Tank poster"
              >
                <Image
                  src="/images/sampurna/poster.jpg"
                  alt="Official Sampurna Septic Tank Telugu service poster with truck photo, 10-minute emergency guarantee, and phone numbers 8185999988, 9603625899, 9110719565"
                  fill
                  sizes="(max-width: 768px) 100vw, 35vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>

              <button
                type="button"
                onClick={() => {
                  if (sfxEnabled) playTactileClick("switch");
                  setPosterOpen(true);
                }}
                className="mt-3 sp-btn w-full inline-flex items-center justify-center gap-2 bg-[#0b0f19] text-[#facc15] py-2.5 text-xs font-black uppercase tracking-wider"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>
                  {lang === "en" ? "Inspect Full Poster" : "పూర్తి పోస్టర్ చూడండి"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Poster Lightbox Modal */}
      {posterOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Sampurna Septic Tank Poster"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#07111d]/92 backdrop-blur-sm p-4"
          onClick={() => setPosterOpen(false)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-md overflow-hidden rounded-2xl bg-black border-[3px] border-[#facc15] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPosterOpen(false)}
              aria-label="Close poster view"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#dc2626] text-white border-2 border-white hover:bg-[#b91c1c] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative h-[86vh] w-full">
              <Image
                src="/images/sampurna/poster.jpg"
                alt="Sampurna Septic Tank Official Poster"
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
