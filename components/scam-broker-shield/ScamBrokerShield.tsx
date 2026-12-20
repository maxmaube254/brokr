"use client";
import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import PageHero from "@/components/shared/PageHero";
import type { Broker } from "@/lib/types";

const tips = [
  "Check that the broker is licensed by a regulator in your country.",
  "Be careful with promises of guaranteed high returns or pressure to act fast.",
  "Verify the withdrawal rules and fees before you deposit any money.",
  "Search the broker name with the word 'scam' and read independent reviews.",
  "Never share your account password or one-time codes with anyone.",
  "Test customer support with a simple question before you open an account.",
];

const ScamBrokerShield = ({ brokers }: { brokers: Broker[] }) => {
  const [query, setQuery] = useState("");
  const [checked, setChecked] = useState(false);
  const match = brokers.find((b) => b.title.toLowerCase() === query.trim().toLowerCase());

  return (
    <>
      <Header />
      <main>
        <PageHero title="Scam Broker Shield" crumb="Scam Broker Shield" description="Check if a broker can be trusted before you open an account." />
        <section className="pt-120 pb-120">
          <div className="container">
            <div className="center-heading mb-60">
              <h2 className="display-4 fw-semibold mb-3">Is This Broker Safe?</h2>
              <p className="m-text mb-0">Type a broker name to see if it appears in our reviewed list.</p>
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
                  <input type="search" placeholder="Enter broker name..." value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Broker name" />
                  <button type="submit" aria-label="Check broker">
                    <i className="ph ph-magnifying-glass"></i>
                  </button>
                </form>
                {checked && (
                  <div className={`mt-4 ${match ? "trusted-badge" : "not-trusted-badge"}`}>
                    {match ? (
                      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                        <p className="m-text fw-semibold mb-0 text-n700">
                          <i className="ph ph-seal-check me-2"></i>
                          {match.title} is in our reviewed broker list. Rating {match.rating}/5.
                        </p>
                        <Link href="/broker-review/oanda" className="btn btn-secondary btn-sm fw-semibold">
                          Read Review
                        </Link>
                      </div>
                    ) : (
                      <p className="m-text fw-semibold mb-0">
                        <i className="ph ph-warning-circle me-2"></i>
                        We have no review for &ldquo;{query}&rdquo;. Be careful and check the broker with your local regulator.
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
