import Link from "next/link";
import { Container } from "@/components/ui";
import { Logo } from "@/components/logo";
import { site } from "@/lib/site";
import { courses } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-navy pt-14 pb-8 text-slate-300">
      <Container>
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-4 max-w-xs text-slate-400">
              {site.city} shahridagi zamonaviy {site.tagline}. Bilim, natija va
              ishonch.
            </p>
          </div>

          <FooterCol title="Kurslar">
            {courses.slice(0, 4).map((c) => (
              <FooterLink key={c.slug} href={`/kurslar/${c.slug}`}>
                {c.title}
              </FooterLink>
            ))}
          </FooterCol>

          <FooterCol title="Markaz">
            <FooterLink href="/biz-haqimizda">Biz haqimizda</FooterLink>
            <FooterLink href="/ustozlar">Ustozlar</FooterLink>
            <FooterLink href="/natijalar">Natijalar</FooterLink>
            <FooterLink href="/maqolalar">Maqolalar</FooterLink>
          </FooterCol>

          <FooterCol title="Aloqa">
            <FooterLink href={`tel:${site.phone.replace(/\s/g, "")}`}>
              {site.phone}
            </FooterLink>
            <FooterLink href={site.telegramUrl}>
              Telegram: {site.telegram}
            </FooterLink>
            <span className="block text-slate-400">{site.address}</span>
          </FooterCol>
        </div>

        <div className="mt-9 border-t border-white/10 pt-5 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} {site.name}. Barcha huquqlar himoyalangan.
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h4 className="mb-3.5 font-display font-bold text-white">{title}</h4>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className="text-slate-400 transition hover:text-white">
      {children}
    </Link>
  );
}
