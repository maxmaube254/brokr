import { notFound } from "next/navigation";
import type { Metadata } from "next";
import EducationDetail from "@/components/education/EducationDetail";
import { getArticles } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const articles = await getArticles();
  const article = articles.find((a) => a.slug === params.slug.toLowerCase());
  if (!article) return { title: "Trading Guide | TradeEdge" };
  return { title: `${article.title} | TradeEdge`, description: article.excerpt };
}

export default async function EducationDetailPage({ params }: { params: { slug: string } }) {
  const articles = await getArticles();
  const article = articles.find((a) => a.slug === params.slug.toLowerCase());
  if (!article) notFound();
  return <EducationDetail article={article} articles={articles} />;
}
