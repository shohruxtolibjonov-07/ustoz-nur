"use client";

import { useState } from "react";
import { Container, Section } from "@/components/ui";
import { CourseCard } from "@/components/cards";
import { courses, subjects } from "@/lib/data";

export function CourseFilter() {
  const [active, setActive] = useState<string>("Barchasi");

  const filtered =
    active === "Barchasi"
      ? courses
      : courses.filter((c) => c.subject === active);

  return (
    <Section>
      <Container>
        <div className="mb-8 flex flex-wrap gap-2.5">
          {subjects.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setActive(s)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                active === s
                  ? "bg-primary text-white"
                  : "border border-line bg-white text-slate-600 hover:border-primary"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <CourseCard key={c.slug} course={c} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
