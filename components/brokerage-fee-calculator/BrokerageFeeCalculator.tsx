"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Broker } from "@/lib/types";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";

const BrokerageFeeCalculator = ({ brokers }: { brokers: Broker[] }) => {
  const [amount, setAmount] = useState("1000");
  const trade = Math.max(parseFloat(amount) || 0, 0);
  const rows = brokers.slice(0, 5).map((b, i) => {
    const commission = i === 0 ? 0 : trade * 0.0002 * (i + 1);
    const fxFee = trade * 0.001 * (i % 3 === 0 ? 1 : 0.5);
    const total = commission + fxFee;
    return { ...b, commission, fxFee, total };
  });

  return (
    <>
      <Header />
      <main>
        <section className="hero-breadcrumb-three">
          <div className="container position-relative" style={{ zIndex: 2 }}>
            <div className="center-heading">
              <h2 className="display-4 text-white fw-semibold mb-3 mb-lg-4">Stock Fee Calculator</h2>
              <p className="text-white l-text mb-0">Estimate what you pay to buy and hold stocks at different brokers.</p>
            </div>
          </div>
        </section>
        <section className="brokerage-calculator pb-120">
          <div className="container">
            <div className="box-lg mb-60">
              <h5 className="fw-semibold mb-3">Stock Trade Amount (USD)</h5>
              <div className="amount-box">
                <input type="number" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} aria-label="Trade amount in US dollars" />
                <span className="btn btn-secondary fw-semibold">USD</span>
              </div>
              <p className="s-text mb-0 mt-3">Sample rates are used for this estimate. Check the broker review for the latest fee schedule. This is not financial advice.</p>
              <div className="d-flex flex-wrap gap-3 mt-4">
                <Link href="/compare-brokers" className="btn btn-secondary btn-sm fw-semibold">
                  Compare Brokers <i className="ph ph-arrow-right"></i>
                </Link>
                <Link href="/brokers" className="btn btn-outline-primary btn-sm fw-semibold">
                  All Brokers
                </Link>
              </div>
            </div>
            <div className="box-lg">
              <h4 className="fw-semibold bb-dashed">Estimated Fees</h4>
              <div className="table-responsive">
                <table className="w-100 bordered-table" style={{ minWidth: 560 }}>
                  <thead>
                    <tr>
                      <th className="py-3">
                        <p className="fw-semibold mb-0 text-n700">Broker</p>
                      </th>
                      <th className="py-3">
                        <p className="fw-semibold mb-0 text-n700">Commission</p>
                      </th>
                      <th className="py-3">
                        <p className="fw-semibold mb-0 text-n700">FX Fee</p>
                      </th>
                      <th className="py-3">
                        <p className="fw-semibold mb-0 text-n700">Total</p>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map(({ image, title, commission, fxFee, total }) => (
                      <tr key={title}>
                        <td className="py-3">
                          <div className="d-flex align-items-center gap-2">
                            <Image src={image} width={32} height={32} alt="" />
                            <p className="m-text fw-medium mb-0">{title}</p>
                          </div>
                        </td>
                        <td className="py-3">
                          <p className="m-text mb-0">${commission.toFixed(2)}</p>
                        </td>
                        <td className="py-3">
                          <p className="m-text mb-0">${fxFee.toFixed(2)}</p>
                        </td>
                        <td className="py-3">
                          <p className="m-text fw-semibold text-n700 mb-0">${total.toFixed(2)}</p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default BrokerageFeeCalculator;
