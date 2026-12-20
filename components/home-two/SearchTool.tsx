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
  { image: tool1, href: "/prop-firms", delay: 0, title: "Top Prop Firms", text: "Compare funded account plans, profit splits, fees and rules." },
  { image: tool2, href: "/brokers", delay: 50, title: "Top Brokers", text: "Find regulated brokers for forex, stocks, CFDs, crypto and futures." },
  { image: tool3, href: "/compare-prop-firms", delay: 100, title: "Compare Prop Firms", text: "See funding, profit splits and loss rules side by side." },
  { image: tool4, href: "/prop-firm-calculator", delay: 150, title: "Prop Firm Calculator", text: "Turn profit targets and loss limits into real money." },
  { image: tool5, href: "/position-size-calculator", delay: 200, title: "Position Size Calculator", text: "Set the same risk on every trade in seconds." },
  { image: tool6, href: "/compare-brokers", delay: 250, title: "Compare Brokers", text: "Check fees, platforms and protection side by side." },
  { image: tool7, href: "/education", delay: 300, title: "Trading Education", text: "Free guides on prop trading, risk, charts and psychology." },
  { image: tool8, href: "/find-my-match", delay: 350, title: "Find My Match", text: "Answer three questions and get matched to a firm or broker." },
];

const SearchTool = () => {
  return (
    <section className="search-tool pt-120 pb-120">
      <div className="container">
        <div className="row mb-60">
          <div data-aos="zoom-in" className="col-md-6">
            <h2 className="display-4 fw-semibold">Everything You Need to Trade with an Edge</h2>
          </div>
          <div data-aos="zoom-in" className="col-md-6 col-lg-5 offset-lg-1 col-xl-4 offset-xl-2">
            <p className="m-text mb-40">Prop firms, brokers, calculators and education in one place. Every page is free and built for active traders.</p>
            <Link href="/tools" className="btn btn-secondary fw-semibold d-inline-flex align-items-center gap-2">
              All Trading Tools <i className="ph ph-arrow-right"></i>
            </Link>
          </div>
        </div>
        <div className="row g-3">
          {tools.map(({ image, href, delay, title, text }) => (
            <div key={title} className="col-sm-6 col-lg-4 col-xl-3">
              <Link href={href} data-aos="zoom-in" data-aos-delay={delay} className="tool-box h-100">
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
