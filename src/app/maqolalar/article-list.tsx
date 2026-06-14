"use client";

import Link from "next/link";
import { useState } from "react";
import { Container, Section, Pill } from "@/components/ui";
import { articles, articleCategories } from "@/lib/data";

export function ArticleList() {
  const [active, setActive] = useState<string>("Barchasi");

  const filtered =
    active === "Barchasi"
      ? articles
      : articles.filter((a) => a.category === active);

  return (
    <Section>
      <Container>
        <div className="mb-8 flex flex-wrap gap-2.5">
          {articleCategories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                active === c
                  ? "bg-primary text-white"
                  : "border border-line bg-white text-slate-600 hover:border-primary"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((a) => (
            <Link
              key={a.slug}
              href={`/maqolalar/${a.slug}`}
              className="group flex flex-col rounded-2xl border border-line bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-card"
            >
              <Pill>{a.category}</Pill>
              <h3 className="mt-3 text-lg font-bold group-hover:text-primary">
                {a.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-sm text-muted">{a.excerpt}</p>
              <div className="mt-4 flex items-center justify-between text-[13px] text-muted">
                <span>{a.author}</span>
                <span>{a.date}</span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
