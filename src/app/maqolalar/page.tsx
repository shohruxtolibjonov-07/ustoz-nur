import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { ArticleList } from "./article-list";

export const metadata: Metadata = {
  title: "Maqolalar",
  description: "Foydali maqolalar, maslahatlar va o'quv materiallari.",
};

export default function MaqolalarPage() {
  return (
    <>
      <PageHeader
        pill="Bilim bazasi"
        title="Maqolalar va foydali materiallar"
        subtitle="Ustozlarimizdan amaliy maslahatlar — fanlar bo'yicha kategoriyalangan"
      />
      <ArticleList />
    </>
  );
}
