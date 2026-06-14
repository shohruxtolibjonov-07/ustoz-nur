import Link from "next/link";
import { site } from "@/lib/site";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-navy text-lg font-extrabold text-white">
        U
      </span>
      <span
        className={`font-display text-xl font-extrabold ${light ? "text-white" : "text-navy"}`}
      >
        {site.name}
      </span>
    </Link>
  );
}
