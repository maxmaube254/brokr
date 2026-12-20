"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Broker } from "@/lib/types";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import PageHero from "@/components/shared/PageHero";
import OutboundButton from "@/components/shared/OutboundButton";

const BrokersList = ({ brokers }: { brokers: Broker[] }) => {
  const categories = ["All", ...Array.from(new Set(brokers.map((b) => b.category)))];
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = brokers.filter((b) => (active === "All" ? true : b.category === active)).filter((b) => b.title.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <>
      <Header />
      <main>
        <PageHero title="Best Brokers" crumb="Brokers" description="Compare regulated brokers for forex, stocks, CFDs, crypto and futures. Check fees, platforms and client protection before you open an account." />
        <section className="pt-120 pb-120">
          <div className="container">
            <div className="row g-4 mb-60 align-items-end">
              <div className="col-lg-7">
                <div className="d-flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button key={category} type="button" className={`btn btn-sm fw-semibold ${active === category ? "btn-secondary" : "btn-outline-secondary"}`} onClick={() => setActive(category)}>
                      {category}
                    </button>
                  ))}
                </div>
              </div>
              <div className="col-lg-5">
                <div className="search-bar position-relative">
                  <input type="search" placeholder="Search brokers..." value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search brokers" className="w-100" style={{ paddingRight: 44 }} />
                  <i className="ph ph-magnifying-glass fs-5 position-absolute" style={{ right: 16, top: 14 }}></i>
                </div>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="box-lg text-center">
                <h4 className="fw-semibold mb-2">No brokers match your filter</h4>
                <p className="m-text mb-0">Try another market or clear the search.</p>
              </div>
            ) : (
              <div className="row g-3 g-xl-4">
                {filtered.map(({ slug, image, title, rating, users, category, feeLevel, inactivityFee, investorProtection, mobilePlatform, summary, affiliateUrl }) => (
                  <div key={slug} className="col-md-6 col-xl-4">
                    <div className="broker-box h-100">
                      <div className="inner">
                        <div className="d-flex align-items-center gap-3 bb-n40">
                          <div className="img f-center">
                            <Image width="52" height="52" src={image} alt="" />
                          </div>
                          <div>
                            <h4 className="fw-semibold mb-2">{title}</h4>
                            <div className="d-flex align-items-center gap-2">
                              <span className="text-secondary d-flex align-items-center fs-5">
                                <i className="ph ph-star-fill"></i>
                              </span>
                              <p className="l-text fw-medium mb-0">{rating}/5</p>
                              <span className="s-text">• {category}</span>
                            </div>
                          </div>
                        </div>
                        <p className="s-text mb-3">{summary}</p>
                        <div className="bb-n40">
                          <table className="w-100">
                            <tbody>
                              <tr>
                                <td className="w-50 py-1">
                                  <p className="m-text fw-medium mb-0">Fee Level:</p>
                                </td>
                                <td className="w-50 py-1">
                                  <p className="m-text fw-medium mb-0">{feeLevel}</p>
                                </td>
                              </tr>
                              <tr>
                                <td className="py-1">
                                  <p className="m-text fw-medium mb-0">Inactivity Fee:</p>
                                </td>
                                <td className="py-1">
                                  <p className="m-text fw-medium mb-0">{inactivityFee}</p>
                                </td>
                              </tr>
                              <tr>
                                <td className="py-1">
                                  <p className="m-text fw-medium mb-0">Investor Protection:</p>
                                </td>
                                <td className="py-1">
                                  <p className="m-text fw-medium mb-0">{investorProtection}</p>
                                </td>
                              </tr>
                              <tr>
                                <td className="py-1">
                                  <p className="m-text fw-medium mb-0">Mobile Platform:</p>
                                </td>
                                <td className="py-1">
                                  <p className="m-text fw-medium mb-0">{mobilePlatform}</p>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                        <p className="s-text mb-3">{users} traders chose this broker</p>
                        <div className="d-flex flex-column gap-2 mt-auto">
                          <OutboundButton href={affiliateUrl} className="btn btn-secondary fw-semibold f-center gap-2" ariaLabel={`Visit ${title}`}>
                            Visit Broker <i className="ph ph-arrow-right"></i>
                          </OutboundButton>
                          <Link href={`/broker-review/${slug}`} className="text-primary fw-semibold f-center gap-2">
                            Read Review <i className="ph ph-arrow-right"></i>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <p className="s-text mt-40 mb-0">
              Some buttons are affiliate links. They never change our ratings. Trading involves risk, and past results do not promise future results.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default BrokersList;
