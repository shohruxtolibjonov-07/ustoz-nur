"use client";

import { useState } from "react";
import { courses } from "@/lib/data";

type Props = {
  defaultCourse?: string;
  variant?: "hero" | "page";
};

export function LeadForm({ defaultCourse, variant = "page" }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const isHero = variant === "hero";
  const labelClass = isHero ? "text-white" : "text-ink";
  const inputClass = isHero
    ? "w-full rounded-xl border border-white/20 bg-white/95 px-3.5 py-3 text-[15px] outline-none focus:ring-2 focus:ring-amber"
    : "w-full rounded-xl border border-line bg-white px-3.5 py-3 text-[15px] outline-none focus:border-primary focus:ring-2 focus:ring-primary/30";

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // 5-bosqich (back-end)da bu ma'lumot Telegram botga yuboriladi.
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 600);
  }

  if (status === "sent") {
    return (
      <div
        className={`rounded-2xl p-6 text-center ${isHero ? "bg-white/10 text-white" : "bg-success/10 text-ink"}`}
      >
        <div className="text-3xl">✓</div>
        <h3 className={`mt-2 text-lg font-bold ${labelClass}`}>
          Rahmat! Arizangiz qabul qilindi
        </h3>
        <p className={isHero ? "text-slate-300" : "text-muted"}>
          Tez orada operatorlarimiz siz bilan bog&apos;lanadi.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input
        required
        name="name"
        placeholder="Ismingiz"
        className={inputClass}
      />
      <input
        required
        name="phone"
        type="tel"
        placeholder="+998 __ ___ __ __"
        className={inputClass}
      />
      <select
        name="course"
        defaultValue={defaultCourse ?? ""}
        className={inputClass}
      >
        <option value="" disabled>
          Kursni tanlang
        </option>
        {courses.map((c) => (
          <option key={c.slug} value={c.slug}>
            {c.title}
          </option>
        ))}
      </select>
      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex w-full items-center justify-center rounded-xl bg-amber px-5 py-3.5 text-[15px] font-bold text-[#1a1300] shadow-[0_8px_20px_rgba(245,158,11,0.35)] transition hover:bg-amber-dark disabled:opacity-70"
      >
        {status === "sending" ? "Yuborilmoqda..." : "Yuborish"}
      </button>
      <p
        className={`text-center text-[12.5px] ${isHero ? "text-slate-400" : "text-muted"}`}
      >
        Arizangiz zumda Telegram orqali adminlarga yetib boradi
      </p>
    </form>
  );
}
