import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PropFirmReview from "@/components/prop-firms/PropFirmReview";
import { getPropFirm, getPropFirms } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const firm = await getPropFirm(slug);
  if (!firm) return { title: "Prop Firm Review | TradeEdge" };
  return {
    title: `${firm.name} Review 2026 | Funding, Rules & Payouts | TradeEdge`,
    description: `${firm.name} review: ${firm.maxFunding} funding, ${firm.profitSplit} profit split, ${firm.challengeFee} challenge fee. Read the rules and costs.`,
  };
}

export default async function PropFirmReviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const firms = await getPropFirms();
  const firm = firms.find((f) => f.slug === slug.toLowerCase());
  if (!firm) notFound();
  return <PropFirmReview firm={firm} firms={firms} />;
}
