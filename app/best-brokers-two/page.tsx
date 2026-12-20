import BestBrokersTwo from "@/components/best-brokers/BestBrokersTwo";
import { getBrokers } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Page() {
  const brokers = await getBrokers();
  return <BestBrokersTwo brokers={brokers} />;
}
