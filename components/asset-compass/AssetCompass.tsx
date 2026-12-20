"use client";
import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import PageHero from "@/components/shared/PageHero";

const options = [
  { id: "short", label: "Less than 1 year", text: "Favor liquid assets and low-fee brokers." },
  { id: "medium", label: "1 to 5 years", text: "A mix of index funds and blue-chip stocks fits well." },
  { id: "long", label: "More than 5 years", text: "You can accept more risk for higher potential returns." },
];

const riskOptions = [
  { id: "low", label: "Low risk", text: "Bonds, money market funds, broad ETFs. Focus on capital protection." },
  { id: "mid", label: "Medium risk", text: "Large-cap stocks, balanced ETFs and some international exposure." },
  { id: "high", label: "High risk", text: "Growth stocks, small caps, forex and crypto. High volatility." },
];

const AssetCompass = () => {
  const [horizon, setHorizon] = useState("medium");
  const [risk, setRisk] = useState("mid");
  const chosenHorizon = options.find((o) => o.id === horizon)!;
  const chosenRisk = riskOptions.find((o) => o.id === risk)!;

  return (
    <>
      <Header />
      <main>
        <PageHero title="Asset Compass" crumb="Asset Compass" description="Find out which assets fit your goals and which brokers offer them." />
        <section className="pt-120 pb-120">
          <div className="container">
            <div className="time-horizon box-lg mb-60">
              <h4 className="fw-semibold mb-4">1. Your time horizon</h4>
              <div className="radio-container row g-3">
                {options.map((o) => (
                  <div key={o.id} className="col-md-4">
                    <label className={`box d-block h-100 cursor-pointer ${horizon === o.id ? "border-primary" : ""}`}>
                      <div className="form-check d-flex align-items-center gap-2 mb-2">
                        <input className="form-check-input" type="radio" name="horizon" checked={horizon === o.id} onChange={() => setHorizon(o.id)} />
                        <span className="m-text fw-semibold text-n700">{o.label}</span>
                      </div>
                      <p className="s-text mb-0">{o.text}</p>
                    </label>
                  </div>
                ))}
              </div>
            </div>
            <div className="box-lg mb-60">
              <h4 className="fw-semibold mb-4">2. Your risk comfort</h4>
              <div className="radio-container row g-3">
                {riskOptions.map((o) => (
                  <div key={o.id} className="col-md-4">
                    <label className={`box d-block h-100 cursor-pointer ${risk === o.id ? "border-primary" : ""}`}>
                      <div className="form-check d-flex align-items-center gap-2 mb-2">
                        <input className="form-check-input" type="radio" name="risk" checked={risk === o.id} onChange={() => setRisk(o.id)} />
                        <span className="m-text fw-semibold text-n700">{o.label}</span>
                      </div>
                      <p className="s-text mb-0">{o.text}</p>
                    </label>
                  </div>
                ))}
              </div>
            </div>
            <div className="top-brokers box-lg">
              <h2 className="h4 fw-semibold pb-3 mb-4">Your Asset Match</h2>
              <div className="row g-3 mb-4">
                <div className="col-md-6">
                  <div className="box primary h-100">
                    <p className="s-text mb-1">Time horizon</p>
                    <h5 className="fw-semibold mb-2">{chosenHorizon.label}</h5>
                    <p className="m-text mb-0">{chosenHorizon.text}</p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="box primary h-100">
                    <p className="s-text mb-1">Risk comfort</p>
                    <h5 className="fw-semibold mb-2">{chosenRisk.label}</h5>
                    <p className="m-text mb-0">{chosenRisk.text}</p>
                  </div>
                </div>
              </div>
              <p className="m-text mb-4">This is general information, not financial advice. Compare fees and regulation before you open an account.</p>
              <div className="d-flex flex-wrap gap-3">
                <Link href="/best-brokers-one" className="btn btn-secondary fw-semibold">
                  See Matching Brokers <i className="ph ph-arrow-right"></i>
                </Link>
                <Link href="/compare-brokers" className="btn btn-outline-primary fw-semibold">
                  Compare Brokers
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default AssetCompass;
