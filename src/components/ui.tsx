import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function Container({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1180px] px-5 sm:px-6 ${className}`}>
      {children}
    </div>
  );
}

export function Pill({
  children,
  tone = "primary",
}: {
  children: ReactNode;
  tone?: "primary" | "amber";
}) {
  const tones = {
    primary: "bg-primary/10 text-primary",
    amber: "bg-amber/15 text-amber-dark",
  };
  return (
    <span
      className={`inline-block rounded-full px-3.5 py-1.5 text-[13px] font-bold ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

const buttonVariants = {
  primary:
    "bg-amber text-[#1a1300] shadow-[0_8px_20px_rgba(245,158,11,0.35)] hover:bg-amber-dark hover:-translate-y-0.5",
  ghost:
    "bg-white/10 text-white border border-white/25 hover:bg-white/20",
  outline: "bg-white text-primary border border-line hover:border-primary",
  dark: "bg-navy text-white hover:bg-blue",
};

type ButtonProps = {
  variant?: keyof typeof buttonVariants;
  className?: string;
  children: ReactNode;
};

export function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonProps & ComponentProps<"button">) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-[15px] font-bold transition ${buttonVariants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = "primary",
  className = "",
  children,
  href,
  ...props
}: ButtonProps & ComponentProps<typeof Link>) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-[15px] font-bold transition ${buttonVariants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}

export function SectionHead({
  pill,
  title,
  subtitle,
}: {
  pill?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto mb-9 max-w-2xl text-center">
      {pill ? <Pill>{pill}</Pill> : null}
      <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">{title}</h2>
      {subtitle ? <p className="mt-2 text-muted">{subtitle}</p> : null}
    </div>
  );
}

export function PageHeader({
  pill,
  title,
  subtitle,
}: {
  pill?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="bg-gradient-to-br from-navy to-blue py-14 text-white">
      <Container className="text-center">
        {pill ? <Pill tone="amber">{pill}</Pill> : null}
        <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">{title}</h1>
        {subtitle ? (
          <p className="mx-auto mt-2 max-w-2xl text-slate-300">{subtitle}</p>
        ) : null}
      </Container>
    </section>
  );
}

export function Section({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <section className={`py-16 ${className}`}>{children}</section>;
}
