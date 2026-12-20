import EducationHub from "@/components/education/EducationHub";
import { getArticles } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Page() {
  const articles = await getArticles();
  return <EducationHub articles={articles} />;
}
