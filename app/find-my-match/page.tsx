import FindMyMatch from "@/components/find-my-match/FindMyMatch";
import { getBrokers, getPropFirms } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Page() {
  const [brokers, firms] = await Promise.all([getBrokers(), getPropFirms()]);
  return <FindMyMatch brokers={brokers} firms={firms} />;
}
