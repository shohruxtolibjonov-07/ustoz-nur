import type { Metadata } from "next";
import { Container, Section, PageHeader } from "@/components/ui";
import { TeacherCard } from "@/components/cards";
import { teachers } from "@/lib/data";

export const metadata: Metadata = {
  title: "Ustozlar",
  description: "Ustoz-nur o'quv markazi tajribali ustozlari jamoasi.",
};

export default function UstozlarPage() {
  return (
    <>
      <PageHeader
        pill="Jamoa"
        title="Bizning ustozlar"
        subtitle="Yutuqlari, tajribasi va natijalari bilan ishonch uyg'otadigan mutaxassislar"
      />
      <Section>
        <Container>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {teachers.map((t) => (
              <TeacherCard key={t.slug} teacher={t} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
