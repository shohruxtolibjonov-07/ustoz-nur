import type { Metadata } from "next";
import { Container, Section, PageHeader } from "@/components/ui";
import { LeadForm } from "@/components/lead-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Aloqa",
  description: "Ustoz-nur o'quv markazi bilan bog'laning va bepul darsga yoziling.",
};

const contacts = [
  { icon: "📞", label: "Telefon", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
  { icon: "✈️", label: "Telegram", value: site.telegram, href: site.telegramUrl },
  { icon: "📍", label: "Manzil", value: site.address },
];

export default function AloqaPage() {
  return (
    <>
      <PageHeader
        pill="Aloqa"
        title="Bepul birinchi darsga yoziling"
        subtitle="Ariza qoldiring — operatorlarimiz tez orada siz bilan bog'lanadi"
      />

      <Section>
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="text-2xl font-bold">Bog&apos;lanish ma&apos;lumotlari</h2>
            <div className="mt-6 space-y-4">
              {contacts.map((c) => (
                <div key={c.label} className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-xl">
                    {c.icon}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-muted">
                      {c.label}
                    </div>
                    {c.href ? (
                      <a
                        href={c.href}
                        className="font-bold text-ink hover:text-primary"
                      >
                        {c.value}
                      </a>
                    ) : (
                      <div className="font-bold text-ink">{c.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 overflow-hidden rounded-2xl border border-line">
              <iframe
                title="Xarita"
                src="https://www.google.com/maps?q=Urgut&output=embed"
                className="h-64 w-full"
                loading="lazy"
              />
            </div>
          </div>

          <div className="h-fit rounded-2xl border border-line bg-white p-7 shadow-card">
            <h2 className="mb-4 text-2xl font-bold">Ariza qoldirish</h2>
            <LeadForm />
          </div>
        </Container>
      </Section>
    </>
  );
}
