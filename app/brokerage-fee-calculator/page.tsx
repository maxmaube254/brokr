import BrokerageFeeCalculator from "@/components/brokerage-fee-calculator/BrokerageFeeCalculator";
import { getBrokers } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Page() {
  const brokers = await getBrokers();
  return <BrokerageFeeCalculator brokers={brokers} />;
}
