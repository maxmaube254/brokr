import Image from "next/image";
import React from "react";
import tool1 from "@/public/images/tools/tool-1.png";
import tool2 from "@/public/images/tools/tool-2.png";
import tool3 from "@/public/images/tools/tool-3.png";
import tool4 from "@/public/images/tools/tool-4.png";
import tool5 from "@/public/images/tools/tool-5.png";
import tool6 from "@/public/images/tools/tool-6.png";
import tool7 from "@/public/images/tools/tool-7.png";
import tool8 from "@/public/images/tools/tool-8.png";
import Link from "next/link";

const tools = [
  { image: tool1, href: "/best-brokers-one", delay: 0, title: "Best List", text: "Explore and browse top broker lists categorized for easy comparison." },
  { image: tool2, href: "/compare-brokers", delay: 50, title: "Compare Brokers", text: "Save hours of research with our in-depth comparison Tool." },
  { image: tool3, href: "/broker-review/oanda", delay: 100, title: "Broker Reviews", text: "Choose a Broker on your own from more than 100 reviews." },
  { image: tool4, href: "/scam-broker-shield", delay: 150, title: "Scam Shield", text: "Check if a broker can be trusted and it's not a scam." },
  { image: tool5, href: "/find-my-broker", delay: 200, title: "Find My Broker", text: "Find your broker and receive updates on your favorite Brokers." },
  { image: tool6, href: "/my-first-stock-trade-guide", delay: 250, title: "Stock Broker Guide", text: "Stock broker guide and concerns with experts and fellow traders." },
  { image: tool7, href: "/asset-compass", delay: 300, title: "Asset Compass", text: "Find out what assets fit your goals and which brokers offer them." },
  { image: tool8, href: "/fx-fee-calculator", delay: 350, title: "FX Fee Calculator", text: "Calculate the fee of an FX trade at Different brokers." },
];

const SearchTool = () => {
  return (
    <section className="search-tool pt-120 pb-120">
      <div className="container">
        <div className="row mb-60">
          <div data-aos="zoom-in" className="col-md-6">
            <h2 className="display-4 fw-semibold">Tool for Effortless Broker Search</h2>
          </div>
          <div data-aos="zoom-in" className="col-md-6 col-lg-5 offset-lg-1 col-xl-4 offset-xl-2">
            <p className="m-text mb-40">BrokR could focus specifically on cryptocurrencies, providing tools and resources for buying.</p>
            <Link href="/best-brokers-two" className="btn btn-secondary fw-semibold d-inline-flex align-items-center gap-2">
              See All Brokers <i className="ph ph-arrow-right"></i>
            </Link>
          </div>
        </div>
        <div className="row g-3">
          {tools.map(({ image, href, delay, title, text }) => (
            <div key={title} className="col-sm-6 col-lg-4 col-xl-3">
              <Link href={href} data-aos="zoom-in" data-aos-delay={delay} className="tool-box">
                <Image src={image} className="mb-4" alt="" />
                <h4 className="fw-semibold mb-3">{title}</h4>
                <p className="text-n500 s-text">{text}</p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SearchTool;
