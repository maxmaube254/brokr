"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { PropFirm } from "@/lib/types";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import PageHero from "@/components/shared/PageHero";
import OutboundButton from "@/components/shared/OutboundButton";

const markets = ["All", "Forex", "Futures"];
const sortOptions = [
  { id: "rating", label: "Top rated" },
  { id: "funding", label: "Highest max funding" },
  { id: "split", label: "Highest profit split" },
  { id: "fee", label: "Lowest challenge fee" },
];

const firstNumber = (value: string) => {
  const match = value.replace(/,/g, "").match(/(\d+(\.\d+)?)/);
  return match ? Number(match[1]) : 0;
};

const PropFirmsList = ({ firms }: { firms: PropFirm[] }) => {
  const [market, setMarket] = useState("All");
  const [sort, setSort] = useState("rating");
  const [query, setQuery] = useState("");

  const filtered = firms
    .filter((f) => (market === "All" ? true : f.markets.toLowerCase().includes(market.toLowerCase())))
    .filter((f) => f.name.toLowerCase().includes(query.trim().toLowerCase()))
    .slice()
    .sort((a, b) => {
      if (sort === "funding") return firstNumber(b.maxFunding) - firstNumber(a.maxFunding);
      if (sort === "split") return firstNumber(b.profitSplit) - firstNumber(a.profitSplit);
      if (sort === "fee") return firstNumber(a.challengeFee) - firstNumber(b.challengeFee);
      return Number(b.rating) - Number(a.rating);
    });

  return (
    <>
      <Header />
      <main>
        <PageHero
          title="Best Prop Firms"
          crumb="Prop Firms"
          description="Compare funded account programs by funding size, profit split, challenge fee and loss rules. Every firm is reviewed with the same checklist."
        />
        <section className="pt-120 pb-120">
          <div className="container">
            <div className="row g-4 mb-60 align-items-end">
              <div className="col-lg-6">
                <div className="d-flex flex-wrap gap-2">
                  {markets.map((item) => (
                    <button key={item} type="button" className={`btn btn-sm fw-semibold ${market === item ? "btn-secondary" : "btn-outline-secondary"}`} onClick={() => setMarket(item)}>
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div className="col-lg-6">
                <div className="row g-3">
                  <div className="col-sm-7">
                    <div className="search-bar position-relative">
                      <input type="search" placeholder="Search prop firms..." value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search prop firms" className="w-100" style={{ paddingRight: 44 }} />
                      <i className="ph ph-magnifying-glass fs-5 position-absolute" style={{ right: 16, top: 14 }}></i>
                    </div>
                  </div>
                  <div className="col-sm-5">
                    <select className="form-select" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort prop firms">
                      {sortOptions.map((o) => (
                        <option key={o.id} value={o.id}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="box-lg text-center">
                <h4 className="fw-semibold mb-2">No prop firms match your filter</h4>
                <p className="m-text mb-0">Try another market or clear the search.</p>
              </div>
            ) : (
              <div className="row g-3 g-xl-4">
                {filtered.map(({ slug, image, name, rating, users, maxFunding, profitSplit, challengeFee, dailyLoss, maxLoss, payout, markets: firmMarkets, summary, affiliateUrl }) => (
                  <div key={slug} className="col-md-6 col-xl-4">
                    <div className="broker-box h-100">
                      <div className="inner">
                        <div className="d-flex align-items-center gap-3 bb-n40">
                          <div className="img f-center">
                            <Image width="52" height="52" src={image} alt="" />
                          </div>
                          <div>
                            <h4 className="fw-semibold mb-2">{name}</h4>
                            <div className="d-flex align-items-center gap-2">
                              <span className="text-secondary d-flex align-items-center fs-5">
                                <i className="ph ph-star-fill"></i>
                              </span>
                              <p className="l-text fw-medium mb-0">{rating}/5</p>
                              <span className="s-text">• {users} traders</span>
                            </div>
                          </div>
                        </div>
                        <p className="s-text mb-3">{summary.split(". ")[0]}.</p>
                        <div className="bb-n40">
                          <table className="w-100">
                            <tbody>
                              <tr>
                                <td className="w-50 py-1">
                                  <p className="m-text fw-medium mb-0">Max Funding:</p>
                                </td>
                                <td className="w-50 py-1">
                                  <p className="m-text fw-medium mb-0">{maxFunding}</p>
                                </td>
                              </tr>
                              <tr>
                                <td className="py-1">
                                  <p className="m-text fw-medium mb-0">Profit Split:</p>
                                </td>
                                <td className="py-1">
                                  <p className="m-text fw-medium mb-0">{profitSplit}</p>
                                </td>
                              </tr>
                              <tr>
                                <td className="py-1">
                                  <p className="m-text fw-medium mb-0">Challenge Fee:</p>
                                </td>
                                <td className="py-1">
                                  <p className="m-text fw-medium mb-0">{challengeFee}</p>
                                </td>
                              </tr>
                              <tr>
                                <td className="py-1">
                                  <p className="m-text fw-medium mb-0">Daily Loss:</p>
                                </td>
                                <td className="py-1">
                                  <p className="m-text fw-medium mb-0">{dailyLoss}</p>
                                </td>
                              </tr>
                              <tr>
                                <td className="py-1">
                                  <p className="m-text fw-medium mb-0">Max Loss:</p>
                                </td>
                                <td className="py-1">
                                  <p className="m-text fw-medium mb-0">{maxLoss}</p>
                                </td>
                              </tr>
                              <tr>
                                <td className="py-1">
                                  <p className="m-text fw-medium mb-0">Payout:</p>
                                </td>
                                <td className="py-1">
                                  <p className="m-text fw-medium mb-0">{payout}</p>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                        <p className="s-text mb-3">Markets: {firmMarkets}</p>
                        <div className="d-flex flex-column gap-2 mt-auto">
                          <OutboundButton href={affiliateUrl} className="btn btn-secondary fw-semibold f-center gap-2" ariaLabel={`Get funded with ${name}`}>
                            Get Funded <i className="ph ph-arrow-right"></i>
                          </OutboundButton>
                          <Link href={`/prop-firms/${slug}`} className="text-primary fw-semibold f-center gap-2">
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

export default PropFirmsList;
