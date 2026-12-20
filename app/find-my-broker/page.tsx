import FindMyBroker from "@/components/find-my-broker/FindMyBroker";
import { getBrokers } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Page() {
  const brokers = await getBrokers();
  return <FindMyBroker brokers={brokers} />;
}
