import ComparePropFirms from "@/components/prop-firms/ComparePropFirms";
import { getPropFirms } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Page() {
  const firms = await getPropFirms();
  return <ComparePropFirms firms={firms} />;
}
