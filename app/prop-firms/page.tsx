import PropFirmsList from "@/components/prop-firms/PropFirmsList";
import { getPropFirms } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Page() {
  const firms = await getPropFirms();
  return <PropFirmsList firms={firms} />;
}
