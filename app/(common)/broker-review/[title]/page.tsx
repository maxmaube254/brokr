import { notFound } from "next/navigation";
import type { Metadata } from "next";
import BrokerReview from "@/components/broker-review/BrokerReview";
import { getBroker, getBrokers } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: { title: string } }): Promise<Metadata> {
  const broker = await getBroker(params.title);
  if (!broker) return { title: "Broker Review | TradeEdge" };
  return {
    title: `${broker.title} Review 2026 | Fees, Platforms & Safety | TradeEdge`,
    description: `${broker.title} review: ${broker.category} broker with ${broker.feeLevel} fees and ${broker.investorProtection.toLowerCase()} investor protection.`,
  };
}

export default async function BrokerReviewPage({ params }: { params: { title: string } }) {
  const brokers = await getBrokers();
  const broker = brokers.find((b) => b.slug === params.title.toLowerCase());
  if (!broker) notFound();
  return <BrokerReview broker={broker} brokers={brokers} />;
}
