import { notFound } from "next/navigation";
import BrokerReview from "@/components/broker-review/BrokerReview";
import { getBroker, getBrokers } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function BrokerReviewPage({ params }: { params: { title: string } }) {
  const brokers = await getBrokers();
  const broker = await getBroker(params.title);
  if (!broker) notFound();
  return <BrokerReview broker={broker} brokers={brokers} />;
}
