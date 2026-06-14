import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, Section, ButtonLink, Pill } from "@/components/ui";
import { articles } from "@/lib/data";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  return {
    title: article ? article.title : "Maqola",
    description: article?.excerpt,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  return (
    <Section>
      <Container className="max-w-2xl">
        <Pill>{article.category}</Pill>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          {article.title}
        </h1>
        <div className="mt-3 flex items-center gap-3 text-sm text-muted">
          <span>{article.author}</span>
          <span>·</span>
          <span>{article.date}</span>
        </div>

        <div className="mt-7 space-y-4 text-lg leading-relaxed text-slate-700">
          {article.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="mt-10">
          <ButtonLink href="/maqolalar" variant="outline">
            ← Barcha maqolalar
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
