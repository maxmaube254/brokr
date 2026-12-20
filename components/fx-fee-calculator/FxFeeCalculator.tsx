"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Broker } from "@/lib/types";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import PageHero from "@/components/shared/PageHero";

const FxFeeCalculator = ({ brokers }: { brokers: Broker[] }) => {
  const [amount, setAmount] = useState("5000");
  const trade = Math.max(parseFloat(amount) || 0, 0);
  const rows = brokers.slice(0, 5).map((b, i) => {
    const spread = trade * 0.0006 * (i + 1);
    const conversion = trade * 0.003;
    return { ...b, spread, conversion, total: spread + conversion };
  });

  return (
    <>
      <Header />
      <main>
        <PageHero title="FX Fee Calculator" crumb="FX Fee Calculator" description="Estimate the spread and conversion cost of a forex trade at different brokers." />
        <section className="pt-120 pb-120">
          <div className="container">
            <div className="box-lg mb-60">
              <h5 className="fw-semibold mb-3">Trade Size (USD)</h5>
              <div className="amount-box">
                <input type="number" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} aria-label="Trade size in US dollars" />
                <span className="btn btn-secondary fw-semibold">USD</span>
              </div>
            </div>
            <div className="box-lg">
              <h4 className="fw-semibold bb-dashed">Estimated FX Costs</h4>
              <div className="table-responsive">
                <table className="w-100 bordered-table" style={{ minWidth: 560 }}>
                  <thead>
                    <tr>
                      <th className="py-3">
                        <p className="fw-semibold mb-0 text-n700">Broker</p>
                      </th>
                      <th className="py-3">
                        <p className="fw-semibold mb-0 text-n700">Spread Cost</p>
                      </th>
                      <th className="py-3">
                        <p className="fw-semibold mb-0 text-n700">Conversion Fee</p>
                      </th>
                      <th className="py-3">
                        <p className="fw-semibold mb-0 text-n700">Total</p>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map(({ image, title, spread, conversion, total }) => (
                      <tr key={title}>
                        <td className="py-3">
                          <div className="d-flex align-items-center gap-2">
                            <Image src={image} width={32} height={32} alt="" />
                            <p className="m-text fw-medium mb-0">{title}</p>
                          </div>
                        </td>
                        <td className="py-3">
                          <p className="m-text mb-0">${spread.toFixed(2)}</p>
                        </td>
                        <td className="py-3">
                          <p className="m-text mb-0">${conversion.toFixed(2)}</p>
                        </td>
                        <td className="py-3">
                          <p className="m-text fw-semibold text-n700 mb-0">${total.toFixed(2)}</p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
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
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default FxFeeCalculator;
