import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, Section, ButtonLink, Pill } from "@/components/ui";
import { teachers } from "@/lib/data";

export function generateStaticParams() {
  return teachers.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const teacher = teachers.find((t) => t.slug === slug);
  return {
    title: teacher ? teacher.name : "Ustoz",
    description: teacher?.bio,
  };
}

export default async function TeacherPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const teacher = teachers.find((t) => t.slug === slug);
  if (!teacher) notFound();

  return (
    <Section>
      <Container className="max-w-3xl">
        <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
          <div className="grid h-28 w-28 shrink-0 place-items-center rounded-full bg-gradient-to-br from-blue-700 to-primary text-4xl font-extrabold text-white">
            {teacher.initials}
          </div>
          <div>
            <Pill>{teacher.subject}</Pill>
            <h1 className="mt-2 text-3xl font-extrabold">{teacher.name}</h1>
            <p className="text-muted">{teacher.experience}</p>
          </div>
        </div>

        <p className="mt-8 text-lg leading-relaxed text-slate-700">
          {teacher.bio}
        </p>

        <h2 className="mt-8 text-xl font-bold">Yutuq va sertifikatlar</h2>
        <ul className="mt-3 space-y-2.5">
          {teacher.certificates.map((cert) => (
            <li key={cert} className="flex items-start gap-3">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-amber/20 text-sm">
                🏅
              </span>
              <span className="text-slate-700">{cert}</span>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <ButtonLink href="/ustozlar" variant="outline">
            ← Barcha ustozlar
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
