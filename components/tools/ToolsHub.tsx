import React from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import PageHero from "@/components/shared/PageHero";
import tool1 from "@/public/images/tools/tool-4.png";
import tool2 from "@/public/images/tools/tool-5.png";
import tool3 from "@/public/images/tools/tool-3.png";
import tool4 from "@/public/images/tools/tool-6.png";
import tool5 from "@/public/images/tools/tool-8.png";
import tool6 from "@/public/images/tools/tool-2.png";
import tool7 from "@/public/images/tools/tool-7.png";
import tool8 from "@/public/images/tools/tool-1.png";

const tools = [
  { image: tool1, href: "/prop-firm-calculator", title: "Prop Firm Calculator", text: "See your profit target, daily loss limit and max loss in real money for any account size." },
  { image: tool2, href: "/position-size-calculator", title: "Position Size Calculator", text: "Get the right share, unit or lot size from your risk percent and stop-loss." },
  { image: tool3, href: "/compare-prop-firms", title: "Compare Prop Firms", text: "Check funding, profit splits, fees and loss rules for up to three prop firms." },
  { image: tool4, href: "/compare-brokers", title: "Compare Brokers", text: "Check fees, platforms and protection for up to three brokers." },
  { image: tool5, href: "/fx-fee-calculator", title: "FX Fee Calculator", text: "Estimate the spread and conversion cost of a forex trade at popular brokers." },
  { image: tool6, href: "/brokerage-fee-calculator", title: "Stock Fee Calculator", text: "Estimate commissions and FX fees for a stock trade at popular brokers." },
  { image: tool7, href: "/find-my-match", title: "Find My Match", text: "Answer three short questions and get a shortlist of prop firms or brokers." },
  { image: tool8, href: "/scam-broker-shield", title: "Scam Broker Shield", text: "Check if a broker or prop firm is in our reviewed list before you deposit." },
];

const ToolsHub = () => {
  return (
    <>
      <Header />
      <main>
        <PageHero title="Trading Tools" crumb="Tools" description="Free calculators and comparison tools for prop firm traders. No sign-up, no email needed." />
        <section className="pt-120 pb-120">
          <div className="container">
            <div className="row g-4">
              {tools.map(({ image, href, title, text }) => (
                <div key={title} className="col-sm-6 col-lg-4 col-xl-3">
                  <Link href={href} className="tool-box two h-100">
                    <Image src={image} className="mb-4" alt="" />
                    <h4 className="fw-semibold mb-3">{title}</h4>
                    <p className="text-n500 s-text mb-0">{text}</p>
                  </Link>
                </div>
              ))}
            </div>
            <div className="quote mt-60">
              <p className="l-text fw-medium mb-0">All tools give estimates only. They do not promise results and are not financial advice. Always check the latest fees and rules on the prop firm or broker website.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default ToolsHub;
