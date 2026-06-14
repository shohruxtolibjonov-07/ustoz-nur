"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

function useCountUp(target: number, run: boolean, duration = 1400) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!run) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, run, duration]);

  return value;
}

function parse(raw: string) {
  const num = parseInt(raw.replace(/\D/g, ""), 10) || 0;
  const suffix = raw.replace(/[0-9]/g, "");
  return { num, suffix };
}

export function Counters() {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRun(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 gap-5 rounded-2xl bg-white p-7 shadow-card sm:grid-cols-3"
    >
      {site.stats.map((stat) => (
        <Counter key={stat.label} raw={stat.value} label={stat.label} run={run} />
      ))}
    </div>
  );
}

function Counter({
  raw,
  label,
  run,
}: {
  raw: string;
  label: string;
  run: boolean;
}) {
  const { num, suffix } = parse(raw);
  const value = useCountUp(num, run);
  return (
    <div className="text-center">
      <div className="font-display text-4xl font-extrabold text-amber">
        {value}
        {suffix}
      </div>
      <div className="text-[14.5px] font-semibold text-muted">{label}</div>
    </div>
  );
}
