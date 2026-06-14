import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { PlacementTest } from "./placement-test";

export const metadata: Metadata = {
  title: "Daraja aniqlash testi",
  description: "Qisqa onlayn test orqali bilim darajangizni aniqlang.",
};

export default function TestPage() {
  return (
    <>
      <PageHeader
        pill="Placement Test"
        title="Bilim darajangizni aniqlang"
        subtitle="Qisqa test topshiring — tizim sizga mos guruhni tavsiya qiladi"
      />
      <PlacementTest />
    </>
  );
}
