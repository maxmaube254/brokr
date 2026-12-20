"use client";
import Image from "next/image";
import React, { useState } from "react";
import Link from "next/link";
import type { Broker } from "@/lib/types";
import OutboundButton from "@/components/shared/OutboundButton";

const categories = ["All", "Forex", "Stocks", "CFD", "Crypto", "Futures"];

const BestBrokers = ({ brokers }: { brokers: Broker[] }) => {
  const [active, setActive] = useState("All");
  const shown = (active === "All" ? brokers : brokers.filter((b) => b.category === active)).slice(0, 6);

  return (
    <section className="best-brokers pt-120 pb-120">
      <div className="container">
        <div data-aos="fade-in-down" className="title-section text-center">
          <h2 className="display-4 fw-semibold mb-3 mb-lg-4">Best Brokers by Market</h2>
          <p className="l-text mb-60 text-n500">Compare regulated brokers for forex, stocks, CFDs, crypto and futures. Check fees, platforms and client protection before you open an account.</p>
        </div>
        <div data-aos="fade-up" className="tabs">
          <ul className="nav nav-pills justify-content-center" role="tablist">
            {categories.map((category) => (
              <li key={category} className="nav-item" role="presentation">
                <button className={`nav-link ${active === category ? "active" : ""}`} type="button" role="tab" aria-selected={active === category} onClick={() => setActive(category)}>
                  {category}
                </button>
              </li>
            ))}
          </ul>
          <div className="row g-3 g-xl-4 mt-2">
            {shown.map(({ slug, image, title, rating, summary, category, affiliateUrl }) => (
              <div key={slug} className="col-md-6">
                <div className="broker-box h-100">
                  <div className="inner">
                    <div className="d-flex align-items-center gap-3 bb-n40">
                      <div className="img f-center">
                        <Image src={image} width={52} height={52} alt="" />
                      </div>
                      <div>
                        <h4 className="fw-semibold mb-2">{title}</h4>
                        <div className="d-flex align-items-center gap-2">
                          <div className="d-flex align-items-center gap-1">
                            <span className="text-secondary d-flex align-items-center fs-5">
                              <i className="ph ph-star-fill"></i>
                            </span>
                            <p className="l-text fw-medium mb-0">{rating}/5</p>
                          </div>
                          <span className="s-text">• {category}</span>
                        </div>
                      </div>
                    </div>
                    <p className="s-text mb-3">{summary}</p>
                    <div className="d-flex flex-wrap gap-3 align-items-center mt-auto">
                      <OutboundButton href={affiliateUrl} className="btn btn-secondary btn-sm fw-semibold" ariaLabel={`Visit ${title}`}>
                        Visit Broker
                      </OutboundButton>
                      <Link href={`/broker-review/${slug}`} className="text-primary fw-semibold l-text">
                        Read Review <i className="ph ph-arrow-right"></i>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-60">
            <Link href="/compare-brokers" className="btn btn-secondary fw-semibold d-inline-flex align-items-center gap-2">
              Compare Brokers <i className="ph ph-arrow-right"></i>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BestBrokers;
