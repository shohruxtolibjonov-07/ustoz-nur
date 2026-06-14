import Link from "next/link";
import { Container, SectionHead, Section, ButtonLink, Pill } from "@/components/ui";
import { Counters } from "@/components/counters";
import { LeadForm } from "@/components/lead-form";
import {
  CourseCard,
  TeacherCard,
  ResultCard,
  ReviewCard,
} from "@/components/cards";
import { courses, teachers, results, reviews } from "@/lib/data";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy via-blue to-blue-700 text-white">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-amber/30 blur-3xl" />
        <Container className="relative grid items-center gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
          <div>
            <Pill tone="amber">⭐ {site.city}dagi ishonchli o&apos;quv markazi</Pill>
            <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">
              Kelajagingni <span className="text-amber">biz bilan</span> qur
            </h1>
            <p className="mt-4 max-w-xl text-lg text-slate-300">
              Tajribali ustozlar, zamonaviy metodika va aniq natija. Birinchi
              darsni mutlaqo bepul sinab ko&apos;ring — hech qanday majburiyatsiz.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <ButtonLink href="/aloqa">
                Bepul birinchi darsga yozilish →
              </ButtonLink>
              <ButtonLink href="/kurslar" variant="ghost">
                Kurslarni ko&apos;rish
              </ButtonLink>
            </div>
          </div>

          <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur">
            <h3 className="mb-3.5 text-xl font-bold">Tez ariza qoldiring</h3>
            <LeadForm variant="hero" />
          </div>
        </Container>
      </section>

      {/* COUNTERS */}
      <Container className="relative z-10 -mt-9">
        <Counters />
      </Container>

      {/* COURSES */}
      <Section>
        <Container>
          <SectionHead
            pill="Kurslar"
            title="Mashhur kurslar"
            subtitle="Fan bo'yicha o'zingizga mos yo'nalishni tanlang"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {courses.slice(0, 4).map((c) => (
              <CourseCard key={c.slug} course={c} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <ButtonLink href="/kurslar" variant="outline">
              Barcha kurslar →
            </ButtonLink>
          </div>
        </Container>
      </Section>

      {/* TEACHERS */}
      <Section className="bg-white">
        <Container>
          <SectionHead
            pill="Jamoa"
            title="Bizning ustozlar"
            subtitle="Natijaga olib boradigan kuchli mutaxassislar"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teachers.map((t) => (
              <TeacherCard key={t.slug} teacher={t} />
            ))}
          </div>
        </Container>
      </Section>

      {/* RESULTS */}
      <Section>
        <Container>
          <SectionHead
            pill="Natijalar"
            title="O'quvchilarimiz yutuqlari"
            subtitle="Haqiqiy natijalar — haqiqiy odamlar"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {results.slice(0, 4).map((r) => (
              <ResultCard key={r.id} result={r} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <ButtonLink href="/natijalar" variant="outline">
              Barcha natijalar →
            </ButtonLink>
          </div>
        </Container>
      </Section>

      {/* REVIEWS */}
      <Section className="bg-white">
        <Container>
          <SectionHead
            pill="Sharhlar"
            title="Ota-onalar va o'quvchilar fikri"
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {reviews.map((v) => (
              <ReviewCard key={v.id} review={v} />
            ))}
          </div>
        </Container>
      </Section>

      {/* TEST CTA */}
      <Section>
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-amber to-amber-dark p-9 text-[#1a1300] sm:flex-row sm:items-center">
            <div>
              <h2 className="text-3xl font-extrabold">
                Bilim darajangizni tekshiring
              </h2>
              <p className="mt-1 max-w-xl font-semibold">
                Qisqa onlayn test topshiring — tizim sizga eng mos guruhni
                avtomatik tavsiya qiladi.
              </p>
            </div>
            <Link
              href="/test"
              className="inline-flex shrink-0 items-center justify-center rounded-xl border border-line bg-white px-5 py-3.5 text-[15px] font-bold text-primary transition hover:border-primary"
            >
              Testni boshlash →
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}
