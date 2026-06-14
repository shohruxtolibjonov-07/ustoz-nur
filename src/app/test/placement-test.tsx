"use client";

import { useState } from "react";
import Link from "next/link";
import { Container, Section, Button } from "@/components/ui";
import { placementTest, recommendGroup } from "@/lib/test-data";

type Stage = "intro" | "quiz" | "result";

export function PlacementTest() {
  const [stage, setStage] = useState<Stage>("intro");
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);

  const total = placementTest.length;
  const question = placementTest[current];

  function answer(index: number) {
    if (index === question.correct) setScore((s) => s + 1);
    if (current + 1 < total) {
      setCurrent((c) => c + 1);
    } else {
      setStage("result");
    }
  }

  function restart() {
    setStage("intro");
    setCurrent(0);
    setScore(0);
  }

  return (
    <Section>
      <Container className="max-w-2xl">
        <div className="rounded-2xl border border-line bg-white p-7 shadow-card sm:p-9">
          {stage === "intro" ? (
            <div className="text-center">
              <div className="text-5xl">🧠</div>
              <h2 className="mt-4 text-2xl font-bold">
                {total} ta savol · ~3 daqiqa
              </h2>
              <p className="mt-2 text-muted">
                Turli fanlardan qisqa savollar. Yakunida ballingiz va tavsiya
                etilgan guruhni ko&apos;rasiz.
              </p>
              <Button className="mt-6" onClick={() => setStage("quiz")}>
                Testni boshlash →
              </Button>
            </div>
          ) : null}

          {stage === "quiz" ? (
            <div>
              <div className="mb-2 flex items-center justify-between text-sm font-semibold text-muted">
                <span>
                  Savol {current + 1} / {total}
                </span>
                <span>{Math.round((current / total) * 100)}%</span>
              </div>
              <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-line">
                <div
                  className="h-full rounded-full bg-amber transition-all"
                  style={{ width: `${(current / total) * 100}%` }}
                />
              </div>

              <h2 className="text-xl font-bold">{question.q}</h2>
              <div className="mt-5 grid gap-3">
                {question.options.map((opt, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => answer(i)}
                    className="rounded-xl border border-line bg-white px-4 py-3.5 text-left font-semibold transition hover:border-primary hover:bg-primary/5"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {stage === "result" ? (
            <div className="text-center">
              <div className="text-5xl">🎉</div>
              <h2 className="mt-4 text-2xl font-bold">
                Sizning natijangiz: {score} / {total}
              </h2>
              <p className="mt-2 text-muted">Tavsiya etilgan daraja:</p>
              <div className="mt-3 inline-block rounded-xl bg-success/10 px-5 py-3 text-lg font-bold text-success">
                {recommendGroup(score, total)}
              </div>
              <p className="mx-auto mt-5 max-w-md text-muted">
                Aniq guruhni belgilash uchun ariza qoldiring — ustozlarimiz siz
                bilan bog&apos;lanadi.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  href="/aloqa"
                  className="inline-flex items-center justify-center rounded-xl bg-amber px-5 py-3.5 text-[15px] font-bold text-[#1a1300] shadow-[0_8px_20px_rgba(245,158,11,0.35)] transition hover:bg-amber-dark"
                >
                  Ariza qoldirish
                </Link>
                <Button variant="outline" onClick={restart}>
                  Qayta topshirish
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}
