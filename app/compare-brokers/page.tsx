import CompareBrokersTool from "@/components/compare-brokers/CompareBrokersTool";
import { getBrokers } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Page() {
  const brokers = await getBrokers();
  return <CompareBrokersTool brokers={brokers} />;
}
