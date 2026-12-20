import BestBrokers from "@/components/home-two/BestBrokers";
import CommitedSuccess from "@/components/home-two/CommitedSuccess";
import CustomerFeedback from "@/components/home-two/CustomerFeedback";
import DownloadApp from "@/components/home-two/DownloadApp";
import Empower from "@/components/home-two/Empower";
import Footer from "@/components/home-two/Footer";
import Header from "@/components/home-two/Header";
import Hero from "@/components/home-two/Hero";
import HighestRatedBroker from "@/components/home-two/HighestRatedBroker";
import SearchTool from "@/components/home-two/SearchTool";
import { getBrokers } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Home() {
  const brokers = await getBrokers();
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SearchTool />
        <Empower />
        <HighestRatedBroker brokers={brokers} />
        <CommitedSuccess />
        <BestBrokers brokers={brokers} />
        <DownloadApp />
        <CustomerFeedback />
      </main>
      <Footer />
    </>
  );
}
