import type { Metadata } from "next";
import { Container, Section, PageHeader, ButtonLink } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Biz haqimizda",
  description: "Ustoz-nur o'quv markazi haqida ma'lumot, qadriyatlar va manzil.",
};

const values = [
  {
    icon: "🎯",
    title: "Natijaga yo'naltirilgan",
    text: "Har bir o'quvchi uchun aniq maqsad va uni nazorat qilish tizimi.",
  },
  {
    icon: "🤝",
    title: "Ishonchli muhit",
    text: "Ota-onalar uchun shaffof hisobot va xavfsiz o'quv sharoiti.",
  },
  {
    icon: "👩‍🏫",
    title: "Kuchli ustozlar",
    text: "Tajribali, sertifikatlangan va o'z ishiga fidoyi mutaxassislar.",
  },
];

export default function BizHaqimizdaPage() {
  return (
    <>
      <PageHeader
        pill="Biz haqimizda"
        title={`${site.name} ${site.tagline}`}
        subtitle={`${site.city} shahridagi zamonaviy o'quv markazi`}
      />

      <Section>
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold">Bizning maqsad</h2>
            <p className="mt-4 leading-relaxed text-slate-700">
              {site.name} — yoshlarga zamonaviy bilim berish va ularni
              kelajakdagi kasbiy yo&apos;liga tayyorlash uchun tashkil etilgan
              ta&apos;lim-tarbiya markazi. Biz har bir o&apos;quvchining
              individual qobiliyatiga e&apos;tibor qaratamiz.
            </p>
            <p className="mt-3 leading-relaxed text-slate-700">
              Tajribali ustozlar, zamonaviy metodika va qulay sharoit — bularning
              barchasi bitta maqsadga xizmat qiladi: o&apos;quvchilarimizning
              aniq va o&apos;lchanadigan natijasiga.
            </p>
            <div className="mt-6">
              <ButtonLink href="/aloqa">Biz bilan bog&apos;laning</ButtonLink>
            </div>
          </div>

          <div className="grid gap-4 rounded-2xl bg-white p-7 shadow-card sm:grid-cols-3">
            {site.stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display text-3xl font-extrabold text-amber">
                  {s.value}
                </div>
                <div className="text-sm font-semibold text-muted">{s.label}</div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <div className="grid gap-5 lg:grid-cols-3">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-line bg-bg p-6"
              >
                <div className="text-3xl">{v.icon}</div>
                <h3 className="mt-3 text-lg font-bold">{v.title}</h3>
                <p className="mt-1.5 text-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
