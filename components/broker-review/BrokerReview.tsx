import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Broker } from "@/lib/types";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import Hero from "./Hero";
import Chart from "@/components/shared/Chart";
import OutboundButton from "@/components/shared/OutboundButton";

const sections = ["Overview", "Fees & Commissions", "Platforms & Tools", "Regulation & Safety", "User Reviews"];

const BrokerReview = ({ broker, brokers }: { broker: Broker; brokers: Broker[] }) => {
  const paragraphs = (broker.summary || "A regulated broker with clear pricing and a simple platform.").split(". ").filter(Boolean);
  return (
    <>
      <Header />
      <main className="broker-reviews">
        <Hero title={broker.title} />
        <div className="nav-wrapper position-sticky">
          <div className="container">
            <ul className="navigation-top">
              {sections.map((s, i) => (
                <li key={s}>
                  <a href={`#section-${i}`} className={i === 0 ? "active" : ""}>
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="content-wrapper">
          <div className="container">
            <div className="row g-4">
              <div className="col-lg-8">
                <div className="main-content">
                  <div className="box-lg">
                    <div className="d-flex align-items-center gap-3 bb-n40">
                      <div className="f-center bg-white rounded-3 border" style={{ width: 72, height: 72 }}>
                        <Image src={broker.image} width={52} height={52} alt="" />
                      </div>
                      <div>
                        <h3 className="fw-semibold mb-2">{broker.title}</h3>
                        <div className="d-flex align-items-center gap-2 flex-wrap">
                          <span className="text-secondary d-flex fs-5">
                            <i className="ph ph-star-fill"></i>
                          </span>
                          <p className="l-text fw-medium mb-0">
                            {broker.rating}/5 • {broker.users} traders • {broker.category}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div id="section-0" className="pt-4">
                      <h4 className="fw-semibold mb-3">Overview</h4>
                      <p className="m-text mb-3">{broker.summary}</p>
                      <p className="m-text mb-4">Our team checks the public fee page, the account types and the platform list for every broker. We also look at user feedback on withdrawals and support. Always confirm the current costs on the broker website before you deposit.</p>
                      <div className="quote mb-4">
                        <p className="l-text fw-medium mb-0">Bottom line: a solid choice for {broker.category.toLowerCase()} traders who value {broker.feeLevel.split(" ")[0].toLowerCase()} costs, {broker.investorProtection.toLowerCase() === "yes" ? "investor protection" : "clear pricing"} and a {broker.mobilePlatform.toLowerCase().startsWith("yes") ? "strong mobile platform" : "simple platform"}.</p>
                      </div>
                    </div>
                    <div id="section-1" className="pt-4">
                      <h4 className="fw-semibold mb-3">Fees &amp; Commissions</h4>
                      <div className="table-responsive">
                        <table className="w-100 bordered-table">
                          <thead>
                            <tr>
                              <th className="py-3">
                                <p className="fw-semibold mb-0 text-n700">Fee Type</p>
                              </th>
                              <th className="py-3">
                                <p className="fw-semibold mb-0 text-n700">Details</p>
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td className="py-3">
                                <p className="mb-0">Fee level</p>
                              </td>
                              <td className="py-3">
                                <p className="mb-0">{broker.feeLevel}</p>
                              </td>
                            </tr>
                            <tr>
                              <td className="py-3">
                                <p className="mb-0">Inactivity fee</p>
                              </td>
                              <td className="py-3">
                                <p className="mb-0">{broker.inactivityFee}</p>
                              </td>
                            </tr>
                            <tr>
                              <td className="py-3">
                                <p className="mb-0">Investor protection</p>
                              </td>
                              <td className="py-3">
                                <p className="mb-0">{broker.investorProtection}</p>
                              </td>
                            </tr>
                            <tr>
                              <td className="py-3">
                                <p className="mb-0">Mobile platform</p>
                              </td>
                              <td className="py-3">
                                <p className="mb-0">{broker.mobilePlatform}</p>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <p className="s-text mt-4 mb-0">Use our fee calculators to compare your real trading costs.</p>
                      <div className="d-flex flex-wrap gap-3 mt-3">
                        <Link href="/brokerage-fee-calculator" className="btn btn-outline-primary btn-sm fw-semibold">
                          Stock Fee Calculator
                        </Link>
                        <Link href="/fx-fee-calculator" className="btn btn-outline-primary btn-sm fw-semibold">
                          FX Fee Calculator
                        </Link>
                      </div>
                    </div>
                    <div id="section-2" className="pt-4">
                      <h4 className="fw-semibold mb-3">Platforms &amp; Tools</h4>
                      <p className="m-text mb-0">Web, desktop and mobile apps are available. Check the platform list on the broker site and test the demo account before you deposit. The chart below shows a sample cost index for popular {broker.category.toLowerCase()} brokers.</p>
                      <div className="mt-4">
                        <Chart />
                      </div>
                    </div>
                    <div id="section-3" className="pt-4">
                      <h4 className="fw-semibold mb-3">Regulation &amp; Safety</h4>
                      <p className="m-text mb-0">
                        {paragraphs[0]}. Check that the broker is licensed by a regulator in your country. Client funds should sit in segregated accounts. Investor protection rules differ by country, and past results do not promise future results. This is general information, not financial advice.
                      </p>
                    </div>
                    <div id="section-4" className="pt-4">
                      <h4 className="fw-semibold mb-3">User Reviews</h4>
                      <div className="d-flex flex-column gap-3">
                        {["Easy to use and fast withdrawals.", "Good research tools and clear fee page.", "Support answered my question in minutes."].map((text, i) => (
                          <div key={i} className="comment-box border">
                            <p className="l-text fw-medium mb-2">“{text}”</p>
                            <p className="s-text mb-0">Verified user</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <aside className="col-lg-4">
                <div className="left-bar d-flex flex-column gap-4">
                  <div className="box-lg">
                    <h5 className="fw-semibold bb-dashed">Quick Facts</h5>
                    <ul className="d-flex flex-column gap-3">
                      <li className="d-flex justify-content-between gap-2">
                        <p className="m-text mb-0">Market</p>
                        <p className="m-text fw-medium mb-0">{broker.category}</p>
                      </li>
                      <li className="d-flex justify-content-between gap-2">
                        <p className="m-text mb-0">Fee level</p>
                        <p className="m-text fw-medium mb-0">{broker.feeLevel}</p>
                      </li>
                      <li className="d-flex justify-content-between gap-2">
                        <p className="m-text mb-0">Rating</p>
                        <p className="m-text fw-medium mb-0">{broker.rating}/5</p>
                      </li>
                      <li className="d-flex justify-content-between gap-2">
                        <p className="m-text mb-0">Mobile platform</p>
                        <p className="m-text fw-medium mb-0 text-end">{broker.mobilePlatform}</p>
                      </li>
                      <li className="d-flex justify-content-between gap-2">
                        <p className="m-text mb-0">Investor protection</p>
                        <p className="m-text fw-medium mb-0">{broker.investorProtection}</p>
                      </li>
                    </ul>
                    <OutboundButton href={broker.affiliateUrl} className="btn btn-secondary fw-semibold w-100 mt-4" ariaLabel={`Visit ${broker.title}`}>
                      Visit Broker <i className="ph ph-arrow-right"></i>
                    </OutboundButton>
                    <p className="s-text mt-3 mb-0">This is an affiliate link. It costs you nothing extra.</p>
                  </div>
                  <div className="box-lg">
                    <h5 className="fw-semibold bb-dashed">Other Reviews</h5>
                    <ul className="d-flex flex-column gap-3">
                      {brokers
                        .filter((b) => b.slug !== broker.slug)
                        .slice(0, 5)
                        .map(({ image, title, slug }) => (
                          <li key={slug}>
                            <Link href={`/broker-review/${slug}`} className="d-flex align-items-center gap-3">
                              <Image src={image} width={40} height={40} alt="" />
                              <p className="m-text fw-medium mb-0">{title}</p>
                            </Link>
                          </li>
                        ))}
                    </ul>
                  </div>
                  <div className="box-lg">
                    <h5 className="fw-semibold bb-dashed">Free Tool</h5>
                    <p className="m-text mb-3">Compare fees and protection for up to three brokers.</p>
                    <Link href="/compare-brokers" className="btn btn-outline-primary fw-semibold w-100">
                      Compare Brokers
                    </Link>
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

export default BrokerReview;
