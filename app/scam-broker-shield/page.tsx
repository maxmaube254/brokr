import ScamBrokerShield from "@/components/scam-broker-shield/ScamBrokerShield";
import { getBrokers } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Page() {
  const brokers = await getBrokers();
  return <ScamBrokerShield brokers={brokers} />;
}
