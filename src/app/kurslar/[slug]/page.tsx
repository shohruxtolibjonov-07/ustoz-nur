import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, Section, ButtonLink, Pill } from "@/components/ui";
import { LeadForm } from "@/components/lead-form";
import { courses } from "@/lib/data";

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  return {
    title: course ? course.title : "Kurs",
    description: course?.short,
  };
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) notFound();

  return (
    <>
      <section className="bg-gradient-to-br from-navy to-blue py-14 text-white">
        <Container>
          <Pill tone="amber">{course.subject}</Pill>
          <h1 className="mt-3 flex items-center gap-3 text-3xl font-extrabold sm:text-4xl">
            <span>{course.icon}</span>
            {course.title}
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">{course.short}</p>
          <div className="mt-5 flex flex-wrap gap-5 text-sm font-semibold text-slate-200">
            <span>⏱ Davomiyligi: {course.duration}</span>
            <span>👥 Guruh: {course.groupSize}</span>
          </div>
        </Container>
      </section>

      <Section>
        <Container className="grid gap-10 lg:grid-cols-[1.4fr_0.9fr]">
          <div>
            <h2 className="text-2xl font-bold">Dasturda nimalar bor?</h2>
            <ul className="mt-5 space-y-3">
              {course.program.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-success/15 text-sm text-success">
                    ✓
                  </span>
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border border-line bg-white p-6 shadow-soft">
              <h3 className="font-bold text-primary">🎯 Yakuniy natija</h3>
              <p className="mt-1.5 text-slate-700">{course.outcome}</p>
            </div>
          </div>

          <div className="h-fit rounded-2xl border border-line bg-white p-6 shadow-card">
            <h3 className="mb-3.5 text-xl font-bold">Shu kursga yozilish</h3>
            <LeadForm defaultCourse={course.slug} />
          </div>
        </Container>
      </Section>

      <Section className="bg-white pt-0">
        <Container className="text-center">
          <ButtonLink href="/kurslar" variant="outline">
            ← Barcha kurslar
          </ButtonLink>
        </Container>
      </Section>
    </>
  );
}
