import FxFeeCalculator from "@/components/fx-fee-calculator/FxFeeCalculator";
import { getBrokers } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Page() {
  const brokers = await getBrokers();
  return <FxFeeCalculator brokers={brokers} />;
}
