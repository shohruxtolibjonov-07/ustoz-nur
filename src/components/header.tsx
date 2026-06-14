"use client";

import Link from "next/link";
import { useState } from "react";
import { Container, ButtonLink } from "@/components/ui";
import { Logo } from "@/components/logo";
import { nav } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/85 backdrop-blur">
      <Container className="flex h-[72px] items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-7 text-[15px] font-semibold text-slate-700 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <ButtonLink href="/aloqa">Bepul darsga yozilish</ButtonLink>
        </div>

        <button
          type="button"
          aria-label="Menyu"
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-lg border border-line lg:hidden"
        >
          <span className="text-xl">{open ? "✕" : "☰"}</span>
        </button>
      </Container>

      {open ? (
        <div className="border-t border-line bg-white lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 font-semibold text-slate-700 hover:bg-bg"
              >
                {item.label}
              </Link>
            ))}
            <ButtonLink
              href="/aloqa"
              className="mt-2"
              onClick={() => setOpen(false)}
            >
              Bepul darsga yozilish
            </ButtonLink>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
