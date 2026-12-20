import BestBrokers from "@/components/home-two/BestBrokers";
import CommitedSuccess from "@/components/home-two/CommitedSuccess";
import CtaBanner from "@/components/home-two/CtaBanner";
import CustomerFeedback from "@/components/home-two/CustomerFeedback";
import Empower from "@/components/home-two/Empower";
import Footer from "@/components/home-two/Footer";
import Header from "@/components/home-two/Header";
import Hero from "@/components/home-two/Hero";
import SearchTool from "@/components/home-two/SearchTool";
import TopPropFirms from "@/components/home-two/TopPropFirms";
import { getBrokers, getPropFirms } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [brokers, firms] = await Promise.all([getBrokers(), getPropFirms()]);
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SearchTool />
        <Empower />
        <TopPropFirms firms={firms} />
        <BestBrokers brokers={brokers} />
        <CommitedSuccess />
        <CtaBanner />
        <CustomerFeedback />
      </main>
      <Footer />
    </>
  );
}
