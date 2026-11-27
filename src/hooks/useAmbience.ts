"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Soft café-room ambience generated with the Web Audio API (no audio files needed):
 * pink noise through a low-pass filter with a slow "murmur" swell.
 * Audio can only start from a user gesture, so it is off until the toggle is pressed.
 */
export function useAmbience() {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const nodesRef = useRef<AudioNode[]>([]);

  const stop = useCallback(() => {
    const ctx = ctxRef.current;
    const gain = gainRef.current;
    if (ctx && gain) {
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setTargetAtTime(0, ctx.currentTime, 0.15);
      window.setTimeout(() => {
        nodesRef.current.forEach((n) => {
          try {
            (n as AudioScheduledSourceNode).stop?.();
          } catch {}
          n.disconnect();
        });
        nodesRef.current = [];
        ctx.close().catch(() => {});
        if (ctxRef.current === ctx) ctxRef.current = null;
      }, 600);
    }
    setOn(false);
  }, []);

  const start = useCallback(() => {
    const AC: typeof AudioContext | undefined =
      window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    const seconds = 4;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < data.length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.969 * b2 + white * 0.153852;
      b3 = 0.8665 * b3 + white * 0.3104856;
      b4 = 0.55 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.016898;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.value = 900;

    const swell = ctx.createGain();
    swell.gain.value = 0.75;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.12;
    const lfoDepth = ctx.createGain();
    lfoDepth.gain.value = 0.25;
    lfo.connect(lfoDepth).connect(swell.gain);

    const master = ctx.createGain();
    master.gain.value = 0;
    src.connect(lowpass).connect(swell).connect(master).connect(ctx.destination);
    src.start();
    lfo.start();
    master.gain.setTargetAtTime(0.14, ctx.currentTime, 0.4);

    ctxRef.current = ctx;
    gainRef.current = master;
    nodesRef.current = [src, lowpass, swell, lfo, lfoDepth, master];
    setOn(true);
  }, []);

  const toggle = useCallback(() => (on ? stop() : start()), [on, start, stop]);

  useEffect(() => () => stop(), [stop]);

  return { on, toggle };
}
