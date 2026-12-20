"use client";
import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import PageHero from "@/components/shared/PageHero";

const money = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });

const PositionSizeCalculator = () => {
  const [balance, setBalance] = useState("25000");
  const [risk, setRisk] = useState("1");
  const [entry, setEntry] = useState("50");
  const [stop, setStop] = useState("48");

  const accountSize = Math.max(Number(balance) || 0, 0);
  const riskPct = Math.max(Number(risk) || 0, 0);
  const riskAmount = (accountSize * riskPct) / 100;
  const entryPrice = Number(entry) || 0;
  const stopPrice = Number(stop) || 0;
  const distance = Math.abs(entryPrice - stopPrice);
  const units = distance > 0 && entryPrice > 0 ? riskAmount / distance : 0;
  const positionValue = units * entryPrice;
  const lots = units / 100000;

  return (
    <>
      <Header />
      <main>
        <PageHero title="Position Size Calculator" crumb="Position Size Calculator" description="Set the same risk on every trade. Enter your account, risk percent, entry price and stop-loss." />
        <section className="pt-120 pb-120">
          <div className="container">
            <div className="row g-4">
              <div className="col-lg-5">
                <div className="box-lg h-100">
                  <h4 className="fw-semibold bb-dashed">Trade Details</h4>
                  <label className="m-text fw-medium d-block mb-2" htmlFor="balance">
                    Account balance (USD)
                  </label>
                  <div className="amount-box mb-4">
                    <input id="balance" type="number" min="0" step="100" value={balance} onChange={(e) => setBalance(e.target.value)} aria-label="Account balance in US dollars" />
                    <span className="btn btn-secondary fw-semibold">USD</span>
                  </div>
                  <div className="row g-3">
                    <div className="col-sm-6">
                      <label className="m-text fw-medium d-block mb-2" htmlFor="risk">
                        Risk per trade (%)
                      </label>
                      <input id="risk" className="form-control" type="number" min="0" max="100" step="0.1" value={risk} onChange={(e) => setRisk(e.target.value)} />
                    </div>
                    <div className="col-sm-6">
                      <label className="m-text fw-medium d-block mb-2" htmlFor="entry">
                        Entry price
                      </label>
                      <input id="entry" className="form-control" type="number" min="0" step="0.01" value={entry} onChange={(e) => setEntry(e.target.value)} />
                    </div>
                    <div className="col-sm-6">
                      <label className="m-text fw-medium d-block mb-2" htmlFor="stop">
                        Stop-loss price
                      </label>
                      <input id="stop" className="form-control" type="number" min="0" step="0.01" value={stop} onChange={(e) => setStop(e.target.value)} />
                    </div>
                  </div>
                  <p className="s-text mb-0 mt-4">A common rule for prop firm challenges is 0.5% to 1% risk per trade. Never risk more than your daily loss limit allows.</p>
                </div>
              </div>
              <div className="col-lg-7">
                <div className="box-lg h-100">
                  <h4 className="fw-semibold bb-dashed">Your Position Size</h4>
                  <div className="row g-3 mb-4">
                    <div className="col-sm-6">
                      <div className="box primary h-100">
                        <p className="s-text mb-1">Money at Risk</p>
                        <h3 className="fw-semibold mb-1">{money(riskAmount)}</h3>
                        <p className="s-text mb-0">{riskPct}% of {money(accountSize)}</p>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="box primary h-100">
                        <p className="s-text mb-1">Position Size</p>
                        <h3 className="fw-semibold mb-1">{units > 0 ? units.toLocaleString("en-US", { maximumFractionDigits: 2 }) : "0"} units</h3>
                        <p className="s-text mb-0">Shares, coins or contracts</p>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="box primary h-100">
                        <p className="s-text mb-1">Position Value</p>
                        <h3 className="fw-semibold mb-1">{money(positionValue)}</h3>
                        <p className="s-text mb-0">At the entry price</p>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="box primary h-100">
                        <p className="s-text mb-1">Stop Distance</p>
                        <h3 className="fw-semibold mb-1">{distance > 0 ? distance.toLocaleString("en-US", { maximumFractionDigits: 4 }) : "0"}</h3>
                        <p className="s-text mb-0">Price move to your stop</p>
                      </div>
                    </div>
                  </div>
                  <div className="table-responsive">
                    <table className="w-100 bordered-table" style={{ minWidth: 420 }}>
                      <thead>
                        <tr>
                          <th className="py-3">
                            <p className="fw-semibold mb-0 text-n700">Check</p>
                          </th>
                          <th className="py-3">
                            <p className="fw-semibold mb-0 text-n700">Result</p>
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="py-3">
                            <p className="mb-0">Formula</p>
                          </td>
                          <td className="py-3">
                            <p className="mb-0">Risk amount ÷ (entry − stop)</p>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3">
                            <p className="mb-0">Forex standard lots (100,000 units)</p>
                          </td>
                          <td className="py-3">
                            <p className="mb-0">{lots > 0 ? lots.toLocaleString("en-US", { maximumFractionDigits: 2 }) : "0"}</p>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3">
                            <p className="mb-0">Stop on the correct side?</p>
                          </td>
                          <td className="py-3">
                            <p className="mb-0">{distance > 0 ? "Yes" : "Enter an entry and a stop price"}</p>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="s-text mb-0 mt-4">For forex pairs, convert the risk amount and pip value to your account currency. This is an estimate, not financial advice.</p>
                  <div className="d-flex flex-wrap gap-3 mt-4">
                    <Link href="/prop-firm-calculator" className="btn btn-secondary fw-semibold">
                      Prop Firm Calculator <i className="ph ph-arrow-right"></i>
                    </Link>
                    <Link href="/education/position-sizing-basics" className="btn btn-outline-primary fw-semibold">
                      Read the Guide
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default PositionSizeCalculator;
