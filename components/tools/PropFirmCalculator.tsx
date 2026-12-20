"use client";
import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import PageHero from "@/components/shared/PageHero";

const money = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

const PropFirmCalculator = () => {
  const [account, setAccount] = useState("50000");
  const [target, setTarget] = useState("8");
  const [dailyLoss, setDailyLoss] = useState("5");
  const [maxLoss, setMaxLoss] = useState("10");
  const [split, setSplit] = useState("80");

  const size = Math.max(Number(account) || 0, 0);
  const targetAmount = (size * Math.max(Number(target) || 0, 0)) / 100;
  const dailyAmount = (size * Math.max(Number(dailyLoss) || 0, 0)) / 100;
  const maxAmount = (size * Math.max(Number(maxLoss) || 0, 0)) / 100;
  const splitPct = Math.min(Math.max(Number(split) || 0, 0), 100);
  const payout = (targetAmount * splitPct) / 100;
  const riskPerTrade = (size * 1) / 100;

  const fields = [
    { label: "Profit target (%)", value: target, set: setTarget, step: "0.5", max: 100 },
    { label: "Daily loss limit (%)", value: dailyLoss, set: setDailyLoss, step: "0.5", max: 100 },
    { label: "Max loss limit (%)", value: maxLoss, set: setMaxLoss, step: "0.5", max: 100 },
    { label: "Profit split (%)", value: split, set: setSplit, step: "1", max: 100 },
  ];

  return (
    <>
      <Header />
      <main>
        <PageHero title="Prop Firm Calculator" crumb="Prop Firm Calculator" description="Turn a prop firm's profit target and loss limits into real money for your account size." />
        <section className="pt-120 pb-120">
          <div className="container">
            <div className="row g-4">
              <div className="col-lg-5">
                <div className="box-lg h-100">
                  <h4 className="fw-semibold bb-dashed">Your Challenge</h4>
                  <label className="m-text fw-medium d-block mb-2" htmlFor="account">
                    Account size (USD)
                  </label>
                  <div className="amount-box mb-4">
                    <input id="account" type="number" min="0" step="1000" value={account} onChange={(e) => setAccount(e.target.value)} aria-label="Account size in US dollars" />
                    <span className="btn btn-secondary fw-semibold">USD</span>
                  </div>
                  <div className="row g-3">
                    {fields.map((f) => (
                      <div key={f.label} className="col-sm-6">
                        <label className="m-text fw-medium d-block mb-2" htmlFor={f.label}>
                          {f.label}
                        </label>
                        <input id={f.label} className="form-control" type="number" min="0" max={f.max} step={f.step} value={f.value} onChange={(e) => f.set(e.target.value)} />
                      </div>
                    ))}
                  </div>
                  <p className="s-text mb-0 mt-4">Tip: most challenges use 8% to 10% profit target, 5% daily loss and 10% max loss. Check the rulebook of your firm.</p>
                </div>
              </div>
              <div className="col-lg-7">
                <div className="box-lg h-100">
                  <h4 className="fw-semibold bb-dashed">Your Numbers</h4>
                  <div className="row g-3 mb-4">
                    <div className="col-sm-6">
                      <div className="box primary h-100">
                        <p className="s-text mb-1">Profit Target</p>
                        <h3 className="fw-semibold mb-1">{money(targetAmount)}</h3>
                        <p className="s-text mb-0">{target || 0}% of {money(size)}</p>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="box primary h-100">
                        <p className="s-text mb-1">Your Payout at Target</p>
                        <h3 className="fw-semibold mb-1">{money(payout)}</h3>
                        <p className="s-text mb-0">{splitPct}% profit split</p>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="box primary h-100">
                        <p className="s-text mb-1">Daily Loss Limit</p>
                        <h3 className="fw-semibold mb-1">{money(dailyAmount)}</h3>
                        <p className="s-text mb-0">Stop before you reach this number</p>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="box primary h-100">
                        <p className="s-text mb-1">Max Loss Limit</p>
                        <h3 className="fw-semibold mb-1">{money(maxAmount)}</h3>
                        <p className="s-text mb-0">Account closes at this loss</p>
                      </div>
                    </div>
                  </div>
                  <div className="table-responsive">
                    <table className="w-100 bordered-table" style={{ minWidth: 420 }}>
                      <thead>
                        <tr>
                          <th className="py-3">
                            <p className="fw-semibold mb-0 text-n700">Rule</p>
                          </th>
                          <th className="py-3">
                            <p className="fw-semibold mb-0 text-n700">Amount</p>
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="py-3">
                            <p className="mb-0">1% risk per trade</p>
                          </td>
                          <td className="py-3">
                            <p className="mb-0">{money(riskPerTrade)}</p>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3">
                            <p className="mb-0">Half of daily loss limit</p>
                          </td>
                          <td className="py-3">
                            <p className="mb-0">{money(dailyAmount / 2)}</p>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3">
                            <p className="mb-0">Half of max loss limit</p>
                          </td>
                          <td className="py-3">
                            <p className="mb-0">{money(maxAmount / 2)}</p>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="s-text mb-0 mt-4">This is an estimate, not financial advice. Some firms use trailing drawdown or balance-based limits. Always check the rulebook of your firm.</p>
                  <div className="d-flex flex-wrap gap-3 mt-4">
                    <Link href="/prop-firms" className="btn btn-secondary fw-semibold">
                      Compare Prop Firms <i className="ph ph-arrow-right"></i>
                    </Link>
                    <Link href="/position-size-calculator" className="btn btn-outline-primary fw-semibold">
                      Position Size Calculator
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

export default PropFirmCalculator;
