"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Broker, PropFirm } from "@/lib/types";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import OutboundButton from "@/components/shared/OutboundButton";

const steps = ["Goal", "Experience", "Market", "Matches"];

const goals = [
  { value: "prop", label: "Get funded with a prop firm", text: "Trade firm capital and keep a share of the profit." },
  { value: "broker", label: "Open my own trading account", text: "Trade forex, stocks, CFDs, crypto or futures with a regulated broker." },
  { value: "learn", label: "Learn trading first", text: "Start with free guides and a demo account." },
];

const experiences = [
  { value: "beginner", label: "Beginner", text: "Less than 1 year of experience." },
  { value: "intermediate", label: "Intermediate", text: "1 to 3 years, with a written plan." },
  { value: "advanced", label: "Advanced", text: "More than 3 years, profitable on demo or live." },
];

const markets = ["Forex", "Futures", "Stocks", "CFD", "Crypto", "Not sure"];

const FindMyMatch = ({ brokers, firms }: { brokers: Broker[]; firms: PropFirm[] }) => {
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState("prop");
  const [experience, setExperience] = useState("beginner");
  const [market, setMarket] = useState("Forex");

  const sortedFirms = firms.slice().sort((a, b) => Number(b.rating) - Number(a.rating));
  const sortedBrokers = brokers.slice().sort((a, b) => Number(b.rating) - Number(a.rating));

  const matchedFirms = market === "Futures" ? sortedFirms.filter((f) => f.markets.toLowerCase().includes("futures")) : market === "Stocks" || market === "Crypto" ? sortedFirms.filter((f) => f.markets.toLowerCase().includes(market.toLowerCase())).concat(sortedFirms).slice(0, 4) : sortedFirms;
  const matchedBrokers = market === "Not sure" ? sortedBrokers.slice(0, 4) : [...sortedBrokers.filter((b) => b.category.toLowerCase() === market.toLowerCase()), ...sortedBrokers].slice(0, 4);

  const showEducation = goal === "learn";
  const showFirms = goal === "prop" || (goal === "broker" && market === "Not sure");
  const showBrokers = goal === "broker" || (goal === "prop" && market === "Stocks");

  return (
    <>
      <Header />
      <main className="find-broker">
        <section className="hero-breadcrumb-three">
          <div className="container position-relative" style={{ zIndex: 2 }}>
            <div className="center-heading">
              <h2 className="display-4 text-white fw-semibold mb-3 mb-lg-4">Find My Match</h2>
              <p className="text-white l-text mb-0">Answer three short questions and get a shortlist of prop firms or brokers that fit your style.</p>
            </div>
          </div>
        </section>
        <div className="container">
          <div className="steps mb-60">
            <div className="inner">
              {steps.map((label, i) => (
                <div key={label} className="step-box">
                  <div className={`icon f-center ${i <= step ? "check" : "empty"}`}>
                    <span></span>
                    <i className="ph ph-check"></i>
                  </div>
                  <p className={`m-text mb-0 ${i <= step ? "fw-semibold text-n700" : ""}`}>{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="row justify-content-center pb-120">
            <div className="col-lg-9">
              <div className="box-lg">
                {step === 0 && (
                  <>
                    <h4 className="fw-semibold mb-3">What is your main goal?</h4>
                    <div className="d-flex flex-column gap-3 mb-4">
                      {goals.map((o) => (
                        <label key={o.value} className="box d-flex align-items-start gap-3 cursor-pointer">
                          <input type="radio" name="goal" checked={goal === o.value} onChange={() => setGoal(o.value)} />
                          <span>
                            <span className="m-text fw-medium d-block">{o.label}</span>
                            <span className="s-text d-block">{o.text}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                    <button className="btn btn-secondary fw-semibold" onClick={() => setStep(1)}>
                      Next Step <i className="ph ph-arrow-right"></i>
                    </button>
                  </>
                )}
                {step === 1 && (
                  <>
                    <h4 className="fw-semibold mb-3">How much trading experience do you have?</h4>
                    <div className="d-flex flex-column gap-3 mb-4">
                      {experiences.map((o) => (
                        <label key={o.value} className="box d-flex align-items-start gap-3 cursor-pointer">
                          <input type="radio" name="experience" checked={experience === o.value} onChange={() => setExperience(o.value)} />
                          <span>
                            <span className="m-text fw-medium d-block">{o.label}</span>
                            <span className="s-text d-block">{o.text}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                    <div className="d-flex gap-3">
                      <button className="btn btn-outline-secondary fw-semibold" onClick={() => setStep(0)}>
                        Back
                      </button>
                      <button className="btn btn-secondary fw-semibold" onClick={() => setStep(2)}>
                        Next Step <i className="ph ph-arrow-right"></i>
                      </button>
                    </div>
                  </>
                )}
                {step === 2 && (
                  <>
                    <h4 className="fw-semibold mb-3">Which market do you want to trade?</h4>
                    <div className="d-flex flex-wrap gap-2 mb-4">
                      {markets.map((m) => (
                        <button key={m} type="button" className={`btn btn-sm fw-semibold ${market === m ? "btn-secondary" : "btn-outline-secondary"}`} onClick={() => setMarket(m)}>
                          {m}
                        </button>
                      ))}
                    </div>
                    <div className="d-flex gap-3">
                      <button className="btn btn-outline-secondary fw-semibold" onClick={() => setStep(1)}>
                        Back
                      </button>
                      <button className="btn btn-secondary fw-semibold" onClick={() => setStep(3)}>
                        See My Matches <i className="ph ph-arrow-right"></i>
                      </button>
                    </div>
                  </>
                )}
                {step === 3 && (
                  <>
                    <h4 className="fw-semibold mb-2">Your Matches</h4>
                    <p className="m-text mb-4">
                      Goal: <span className="fw-medium text-n700">{goals.find((g) => g.value === goal)?.label}</span> • Experience: <span className="fw-medium text-n700">{experience}</span> • Market: <span className="fw-medium text-n700">{market}</span>
                    </p>

                    {experience === "beginner" && (
                      <div className="quote mb-4">
                        <p className="m-text mb-2 fw-medium text-n700">New to trading? Start here first.</p>
                        <div className="d-flex flex-wrap gap-3">
                          <Link href="/education/how-prop-firms-work" className="text-primary fw-semibold l-text">
                            How Prop Firms Work <i className="ph ph-arrow-right"></i>
                          </Link>
                          <Link href="/education/position-sizing-basics" className="text-primary fw-semibold l-text">
                            Position Sizing Basics <i className="ph ph-arrow-right"></i>
                          </Link>
                        </div>
                      </div>
                    )}

                    {showEducation && (
                      <div className="mb-4">
                        <h5 className="fw-semibold mb-3">Start with free education</h5>
                        <div className="d-flex flex-column gap-3">
                          {[
                            { href: "/education/how-prop-firms-work", title: "How Prop Firms Work: A Simple Guide" },
                            { href: "/education/forex-vs-futures", title: "Forex vs Futures: Which Market Fits Your Style?" },
                            { href: "/education/build-a-risk-management-plan", title: "Build a One-Page Risk Management Plan" },
                          ].map((a) => (
                            <div key={a.href} className="bar d-flex flex-wrap align-items-center justify-content-between gap-3">
                              <h5 className="fw-semibold mb-0">{a.title}</h5>
                              <Link href={a.href} className="btn btn-secondary btn-sm fw-semibold">
                                Read Guide <i className="ph ph-arrow-right"></i>
                              </Link>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {showFirms && (
                      <div className="mb-4">
                        <h5 className="fw-semibold mb-3">Recommended Prop Firms</h5>
                        <div className="d-flex flex-column gap-3">
                          {matchedFirms.slice(0, 4).map(({ slug, image, name, rating, maxFunding, profitSplit, affiliateUrl }) => (
                            <div key={slug} className="bar d-flex flex-wrap align-items-center justify-content-between gap-3">
                              <div className="d-flex align-items-center gap-3">
                                <Image src={image} width={40} height={40} alt="" />
                                <div>
                                  <h5 className="fw-semibold mb-1">{name}</h5>
                                  <p className="s-text mb-0">
                                    Rating {rating}/5 • {maxFunding} • {profitSplit} split
                                  </p>
                                </div>
                              </div>
                              <div className="d-flex gap-2">
                                <Link href={`/prop-firms/${slug}`} className="btn btn-outline-primary btn-sm fw-semibold">
                                  Review
                                </Link>
                                <OutboundButton href={affiliateUrl} className="btn btn-secondary btn-sm fw-semibold" ariaLabel={`Get funded with ${name}`}>
                                  Get Funded
                                </OutboundButton>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {showBrokers && (
                      <div className="mb-4">
                        <h5 className="fw-semibold mb-3">Recommended Brokers</h5>
                        <div className="d-flex flex-column gap-3">
                          {matchedBrokers.slice(0, 4).map(({ slug, image, title, rating, category, feeLevel, affiliateUrl }) => (
                            <div key={slug} className="bar d-flex flex-wrap align-items-center justify-content-between gap-3">
                              <div className="d-flex align-items-center gap-3">
                                <Image src={image} width={40} height={40} alt="" />
                                <div>
                                  <h5 className="fw-semibold mb-1">{title}</h5>
                                  <p className="s-text mb-0">
                                    Rating {rating}/5 • {category} • {feeLevel}
                                  </p>
                                </div>
                              </div>
                              <div className="d-flex gap-2">
                                <Link href={`/broker-review/${slug}`} className="btn btn-outline-primary btn-sm fw-semibold">
                                  Review
                                </Link>
                                <OutboundButton href={affiliateUrl} className="btn btn-secondary btn-sm fw-semibold" ariaLabel={`Visit ${title}`}>
                                  Visit Broker
                                </OutboundButton>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="d-flex flex-wrap gap-3">
                      <button className="btn btn-outline-secondary fw-semibold" onClick={() => setStep(0)}>
                        Start Again
                      </button>
                      <Link href="/compare-prop-firms" className="btn btn-outline-primary fw-semibold">
                        Compare Prop Firms
                      </Link>
                    </div>
                    <p className="s-text mt-4 mb-0">Some buttons are affiliate links. They never change our ratings. This is general information, not financial advice.</p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default FindMyMatch;
