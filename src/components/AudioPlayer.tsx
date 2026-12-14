"use client";

import { useEffect, useRef } from "react";
import { usePortfolioStore } from "@/lib/store";

/**
 * Studio Mirage-style audio controller "(s »)"
 * Generates an ethereal, luxury ambient drone via Web Audio API.
 * Features smooth gain fading and an animated canvas/bar visualizer.
 */
export function AudioPlayer() {
  const isPlaying = usePortfolioStore((s) => s.audioPlaying);
  const setIsPlaying = usePortfolioStore((s) => s.setAudioPlaying);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const isPlayingRef = useRef(false);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close();
      }
    };
  }, []);

  const toggleAudio = async () => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0, ctx.currentTime);
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      // Lowpass filter for deep cinematic warmth
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(380, ctx.currentTime);
      filter.Q.setValueAtTime(3.5, ctx.currentTime);
      filter.connect(masterGain);

      // Root harmonic oscillators (D minor ambient chord: D2, A2, F3)
      const freqs = [73.42, 110.0, 174.61, 220.0];
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = idx === 0 ? "triangle" : "sine";
        // Subtle detuning for lush chorusing
        osc.frequency.setValueAtTime(freq + (idx * 0.4 - 0.6), ctx.currentTime);
        oscGain.gain.setValueAtTime(0.18 / (idx + 1), ctx.currentTime);
        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start();
      });

      // Subtle LFO modulation on filter
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(0.15, ctx.currentTime); // 0.15 Hz slow breathe
      lfoGain.gain.setValueAtTime(140, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();
    }

    const ctx = audioCtxRef.current;
    const gain = gainNodeRef.current;
    if (!ctx || !gain) return;

    if (ctx.state === "suspended") {
      await ctx.resume();
    }

    if (!isPlayingRef.current) {
      // Fade in over 1.8s
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setValueAtTime(gain.gain.value, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.35, ctx.currentTime + 1.8);
      isPlayingRef.current = true;
      setIsPlaying(true);
    } else {
      // Fade out over 0.8s
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setValueAtTime(gain.gain.value, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.8);
      isPlayingRef.current = false;
      setIsPlaying(false);
    }
  };

  // The header badge reads "(s »)", so make that promise true: bare "s" toggles
  // the drone. Guarded against modifiers and text inputs so it never eats typing.
  const toggleRef = useRef(toggleAudio);
  useEffect(() => {
    toggleRef.current = toggleAudio;
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const el = document.activeElement as HTMLElement | null;
      const typing =
        el instanceof HTMLInputElement ||
        el instanceof HTMLTextAreaElement ||
        el instanceof HTMLSelectElement ||
        !!el?.isContentEditable;
      if (typing) return;
      if (e.key === "s" || e.key === "S") {
        e.preventDefault();
        toggleRef.current();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <button
      onClick={toggleAudio}
      className={`group flex min-h-11 min-w-11 items-center justify-center gap-2 px-2 sm:px-3 py-1.5 rounded-full border transition-colors duration-300 text-[0.76rem] font-mono tracking-tight select-none cursor-pointer ${
        isPlaying
          ? "border-accent/40 bg-accent/10 text-foreground"
          : "border-white/10 bg-white/[0.03] text-muted hover:text-foreground hover:border-white/20"
      }`}
      title={isPlaying ? "Mute ambient audio" : "Play ambient audio"}
      aria-label={isPlaying ? "Mute ambient sound" : "Play ambient sound"}
      aria-pressed={isPlaying}
    >
      <span className="hidden sm:inline opacity-70">(s »)</span>
      <div className="hidden sm:flex items-center gap-[2.5px] h-3 px-0.5">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={`w-[2px] rounded-full transition-all duration-300 ${
              isPlaying ? "bg-accent animate-pulse" : "bg-white/30"
            }`}
            style={{
              height: isPlaying ? `${6 + ((i * 3) % 7) + 2}px` : "3px",
              animationDuration: `${0.6 + i * 0.25}s`,
            }}
          />
        ))}
      </div>
      <span className="text-[0.72rem] tracking-normal uppercase font-semibold text-muted group-hover:text-foreground">
        <span className="sm:hidden">{isPlaying ? "Sound on" : "Sound off"}</span>
        <span className="hidden sm:inline">{isPlaying ? "ON" : "OFF"}</span>
      </span>
    </button>
  );
}
