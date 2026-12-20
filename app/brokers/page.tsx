import BrokersList from "@/components/brokers/BrokersList";
import { getBrokers } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Page() {
  const brokers = await getBrokers();
  return <BrokersList brokers={brokers} />;
}
