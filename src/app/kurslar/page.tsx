import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { CourseFilter } from "./course-filter";

export const metadata: Metadata = {
  title: "Kurslar",
  description: "Ustoz-nur o'quv markazi kurslari — fan bo'yicha tanlang.",
};

export default function KurslarPage() {
  return (
    <>
      <PageHeader
        pill="Kurslar"
        title="Bizning kurslar"
        subtitle="Fan bo'yicha filtrlang va o'zingizga mos yo'nalishni tanlang"
      />
      <CourseFilter />
    </>
  );
}
