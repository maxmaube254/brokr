import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { PropFirm } from "@/lib/types";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import PageHero from "@/components/shared/PageHero";
import OutboundButton from "@/components/shared/OutboundButton";

const PropFirmReview = ({ firm, firms }: { firm: PropFirm; firms: PropFirm[] }) => {
  const sentences = firm.summary.split(". ").filter(Boolean);
  const ruleRows = [
    { label: "Profit target", value: firm.profitTarget },
    { label: "Daily loss limit", value: firm.dailyLoss },
    { label: "Maximum loss limit", value: firm.maxLoss },
    { label: "Payout schedule", value: firm.payout },
    { label: "Platforms", value: firm.platform },
    { label: "Markets", value: firm.markets },
  ];

  return (
    <>
      <Header />
      <main className="broker-reviews">
        <PageHero title={`${firm.name} Review`} crumb="Prop Firm Review" description={`${firm.name} at a glance: funding, rules, fees and payouts.`} />
        <div className="content-wrapper pt-120 pb-120">
          <div className="container">
            <div className="row g-4">
              <div className="col-lg-8">
                <div className="main-content">
                  <div className="box-lg">
                    <div className="d-flex align-items-center gap-3 bb-n40">
                      <div className="f-center bg-white rounded-3 border" style={{ width: 72, height: 72 }}>
                        <Image src={firm.image} width={52} height={52} alt="" />
                      </div>
                      <div>
                        <h2 className="fw-semibold mb-2">{firm.name}</h2>
                        <div className="d-flex align-items-center gap-2 flex-wrap">
                          <span className="text-secondary d-flex fs-5">
                            <i className="ph ph-star-fill"></i>
                          </span>
                          <p className="l-text fw-medium mb-0">
                            {firm.rating}/5 • {firm.users} funded traders
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="row g-3 pt-4">
                      {[
                        { label: "Max Funding", value: firm.maxFunding },
                        { label: "Profit Split", value: firm.profitSplit },
                        { label: "Challenge Fee", value: firm.challengeFee },
                        { label: "Payout", value: firm.payout },
                      ].map((s) => (
                        <div key={s.label} className="col-6 col-md-3">
                          <div className="box primary h-100 text-center">
                            <p className="s-text mb-1">{s.label}</p>
                            <h5 className="fw-semibold mb-0">{s.value}</h5>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4">
                      <h4 className="fw-semibold mb-3">Overview</h4>
                      <p className="m-text mb-3">{firm.summary}</p>
                      <p className="m-text mb-4">Our team checks the public rulebook, the fee table and recent trader feedback for every prop firm on TradeEdge. We do not test an account with real money, so always read the current rulebook on the firm website before you pay.</p>
                      <div className="quote mb-0">
                        <p className="l-text fw-medium mb-0">Bottom line: {firm.name} is a good fit if you want {firm.maxFunding.toLowerCase()} in funding, a {firm.profitSplit.toLowerCase()} split and a {firm.challengeFee.toLowerCase()} entry.</p>
                      </div>
                    </div>
                  </div>

                  <div className="box-lg mt-4">
                    <h4 className="fw-semibold mb-3">Challenge Rules</h4>
                    <div className="table-responsive">
                      <table className="w-100 bordered-table">
                        <thead>
                          <tr>
                            <th className="py-3">
                              <p className="fw-semibold mb-0 text-n700">Rule</p>
                            </th>
                            <th className="py-3">
                              <p className="fw-semibold mb-0 text-n700">Details</p>
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {ruleRows.map((row) => (
                            <tr key={row.label}>
                              <td className="py-3">
                                <p className="mb-0">{row.label}</p>
                              </td>
                              <td className="py-3">
                                <p className="mb-0">{row.value}</p>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="s-text mb-0 mt-3">Rules can change. Check the official {firm.name} rulebook before you pay a challenge fee.</p>
                  </div>

                  <div className="box-lg mt-4">
                    <h4 className="fw-semibold mb-3">How to Start with {firm.name}</h4>
                    <ul className="list-disc d-flex flex-column gap-2">
                      <li>
                        <p className="m-text mb-0">Pick an account size. A smaller account costs less and lets you learn the rules with less risk.</p>
                      </li>
                      <li>
                        <p className="m-text mb-0">Read the loss limits and set your risk per trade. A common rule is 0.5% to 1% of the account per trade.</p>
                      </li>
                      <li>
                        <p className="m-text mb-0">Use our Prop Firm Calculator to turn the targets and limits into real money before you trade.</p>
                      </li>
                    </ul>
                    <p className="m-text mb-0 mt-3">{sentences[0] ? `${sentences[0]}.` : ""} This is general information, not financial advice.</p>
                  </div>
                </div>
              </div>

              <aside className="col-lg-4">
                <div className="left-bar d-flex flex-column gap-4">
                  <div className="box-lg">
                    <h5 className="fw-semibold bb-dashed">Quick Facts</h5>
                    <ul className="d-flex flex-column gap-3">
                      <li className="d-flex justify-content-between gap-2">
                        <p className="m-text mb-0">Rating</p>
                        <p className="m-text fw-medium mb-0">{firm.rating}/5</p>
                      </li>
                      <li className="d-flex justify-content-between gap-2">
                        <p className="m-text mb-0">Max funding</p>
                        <p className="m-text fw-medium mb-0 text-end">{firm.maxFunding}</p>
                      </li>
                      <li className="d-flex justify-content-between gap-2">
                        <p className="m-text mb-0">Profit split</p>
                        <p className="m-text fw-medium mb-0 text-end">{firm.profitSplit}</p>
                      </li>
                      <li className="d-flex justify-content-between gap-2">
                        <p className="m-text mb-0">Profit target</p>
                        <p className="m-text fw-medium mb-0 text-end">{firm.profitTarget}</p>
                      </li>
                      <li className="d-flex justify-content-between gap-2">
                        <p className="m-text mb-0">Platforms</p>
                        <p className="m-text fw-medium mb-0 text-end">{firm.platform}</p>
                      </li>
                    </ul>
                    <OutboundButton href={firm.affiliateUrl} className="btn btn-secondary fw-semibold w-100 mt-4" ariaLabel={`Get funded with ${firm.name}`}>
                      Get Funded <i className="ph ph-arrow-right"></i>
                    </OutboundButton>
                    <p className="s-text mt-3 mb-0">This is an affiliate link. It costs you nothing extra.</p>
                  </div>

                  <div className="box-lg">
                    <h5 className="fw-semibold bb-dashed">Free Tool</h5>
                    <p className="m-text mb-3">See your profit target, daily loss limit and max loss in real money.</p>
                    <Link href="/prop-firm-calculator" className="btn btn-outline-primary fw-semibold w-100">
                      Open Prop Firm Calculator
                    </Link>
                  </div>

                  <div className="box-lg">
                    <h5 className="fw-semibold bb-dashed">Other Prop Firms</h5>
                    <ul className="d-flex flex-column gap-3">
                      {firms
                        .filter((f) => f.slug !== firm.slug)
                        .slice(0, 5)
                        .map(({ image, name, slug }) => (
                          <li key={slug}>
                            <Link href={`/prop-firms/${slug}`} className="d-flex align-items-center gap-3">
                              <Image src={image} width={40} height={40} alt="" />
                              <p className="m-text fw-medium mb-0">{name}</p>
                            </Link>
                          </li>
                        ))}
                    </ul>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default PropFirmReview;
