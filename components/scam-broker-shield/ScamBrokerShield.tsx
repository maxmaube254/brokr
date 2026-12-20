"use client";
import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import PageHero from "@/components/shared/PageHero";
import type { Broker, PropFirm } from "@/lib/types";

const tips = [
  "Check that the firm or broker is licensed by a regulator in your country.",
  "Be careful with promises of guaranteed high returns or pressure to act fast.",
  "Read the payout and withdrawal rules before you pay a challenge fee or deposit.",
  "Search the firm name with the word 'scam' and read independent reviews and forums.",
  "Never share your account password or one-time codes with anyone.",
  "Test customer support with a simple question before you pay.",
];

const ScamBrokerShield = ({ brokers, firms }: { brokers: Broker[]; firms: PropFirm[] }) => {
  const [query, setQuery] = useState("");
  const [checked, setChecked] = useState(false);
  const key = query.trim().toLowerCase();
  const brokerMatch = brokers.find((b) => b.title.toLowerCase() === key || b.slug === key);
  const firmMatch = firms.find((f) => f.name.toLowerCase() === key || f.slug === key);

  return (
    <>
      <Header />
      <main>
        <PageHero title="Scam Broker Shield" crumb="Scam Broker Shield" description="Check if a broker or prop firm can be trusted before you open an account or pay a challenge fee." />
        <section className="pt-120 pb-120">
          <div className="container">
            <div className="center-heading mb-60">
              <h2 className="display-4 fw-semibold mb-3">Is This Firm Safe?</h2>
              <p className="m-text mb-0">Type a broker or prop firm name to see if it is in our reviewed list.</p>
            </div>
            <div className="row justify-content-center mb-60">
              <div className="col-lg-8">
                <form
                  className="search-box"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setChecked(true);
                  }}
                >
                  <input type="search" placeholder="Enter broker or prop firm name..." value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Broker or prop firm name" />
                  <button type="submit" aria-label="Check firm">
                    <i className="ph ph-magnifying-glass"></i>
                  </button>
                </form>
                {checked && (
                  <div className={`mt-4 ${brokerMatch || firmMatch ? "trusted-badge" : "not-trusted-badge"}`}>
                    {brokerMatch ? (
                      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                        <p className="m-text fw-semibold mb-0 text-n700">
                          <i className="ph ph-seal-check me-2"></i>
                          {brokerMatch.title} is in our reviewed broker list. Rating {brokerMatch.rating}/5.
                        </p>
                        <Link href={`/broker-review/${brokerMatch.slug}`} className="btn btn-secondary btn-sm fw-semibold">
                          Read Review
                        </Link>
                      </div>
                    ) : firmMatch ? (
                      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                        <p className="m-text fw-semibold mb-0 text-n700">
                          <i className="ph ph-seal-check me-2"></i>
                          {firmMatch.name} is in our reviewed prop firm list. Rating {firmMatch.rating}/5.
                        </p>
                        <Link href={`/prop-firms/${firmMatch.slug}`} className="btn btn-secondary btn-sm fw-semibold">
                          Read Review
                        </Link>
                      </div>
                    ) : (
                      <p className="m-text fw-semibold mb-0">
                        <i className="ph ph-warning-circle me-2"></i>
                        We have no review for &ldquo;{query}&rdquo;. Be careful and check the firm with your local regulator.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
            <div className="row g-4">
              {tips.map((tip, i) => (
                <div key={i} className="col-md-6 col-lg-4">
                  <div className="box-lg h-100">
                    <span className="icon-box mb-3">
                      <i className="ph ph-shield-check"></i>
                    </span>
                    <p className="m-text mb-0">{tip}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default ScamBrokerShield;
