import ScamBrokerShield from "@/components/scam-broker-shield/ScamBrokerShield";
import { getBrokers, getPropFirms } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Page() {
  const [brokers, firms] = await Promise.all([getBrokers(), getPropFirms()]);
  return <ScamBrokerShield brokers={brokers} firms={firms} />;
}
