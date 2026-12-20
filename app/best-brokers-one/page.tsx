import BestBrokersOne from "@/components/best-brokers/BestBrokersOne";
import { getBrokers } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Page() {
  const brokers = await getBrokers();
  return <BestBrokersOne brokers={brokers} />;
}
