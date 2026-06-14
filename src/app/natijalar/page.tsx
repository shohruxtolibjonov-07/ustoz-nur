import type { Metadata } from "next";
import { Container, Section, PageHeader, SectionHead } from "@/components/ui";
import { ResultCard } from "@/components/cards";
import { results } from "@/lib/data";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Natijalar",
  description: "O'quvchilarimizning yutuqlari va muvaffaqiyat tarixlari.",
};

export default function NatijalarPage() {
  const caseStudies = results.filter((r) => r.story);

  return (
    <>
      <PageHeader
        pill="Natijalar"
        title="O'quvchilarimiz yutuqlari"
        subtitle="Raqamlar ortida — real odamlar va real muvaffaqiyatlar"
      />

      <Section>
        <Container>
          <div className="mb-12 grid grid-cols-1 gap-5 rounded-2xl bg-white p-7 shadow-card sm:grid-cols-3">
            {site.stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-4xl font-extrabold text-amber">
                  {stat.value}
                </div>
                <div className="text-[14.5px] font-semibold text-muted">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((r) => (
              <ResultCard key={r.id} result={r} />
            ))}
          </div>
        </Container>
      </Section>

      {caseStudies.length > 0 ? (
        <Section className="bg-white">
          <Container>
            <SectionHead
              pill="Muvaffaqiyat tarixlari"
              title="Ular qanday erishdi?"
            />
            <div className="grid gap-5 lg:grid-cols-2">
              {caseStudies.map((r) => (
                <div
                  key={r.id}
                  className="rounded-2xl border border-line bg-bg p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-navy font-bold text-white">
                      {r.initials}
                    </span>
                    <div>
                      <h3 className="font-bold">{r.name}</h3>
                      <span className="text-sm font-semibold text-success">
                        {r.score}
                      </span>
                    </div>
                  </div>
                  <p className="mt-3 text-slate-700">{r.story}</p>
                </div>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
