"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatString } from "@/lib/format";
import type { Broker } from "@/lib/types";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import PageHero from "@/components/shared/PageHero";

const rows = [
  { label: "Minimum Deposit", value: "$0" },
  { label: "Stock Commission", value: "$0" },
  { label: "Forex Spread", value: "0.6 pips" },
  { label: "Inactivity Fee", value: "None" },
  { label: "Mobile Platform", value: "Yes" },
  { label: "Investor Protection", value: "Yes" },
];

const CompareBrokersTool = ({ brokers }: { brokers: Broker[] }) => {
  const [selected, setSelected] = useState<string[]>(brokers.slice(0, 3).map((b) => b.title));
  const [query, setQuery] = useState("");

  const toggle = (title: string) => {
    setSelected((prev) => (prev.includes(title) ? prev.filter((t) => t !== title) : prev.length < 3 ? [...prev, title] : prev));
  };

  const shown = brokers.filter((b) => selected.includes(b.title));
  const filtered = brokers.filter((b) => b.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <Header />
      <main>
        <PageHero title="Compare Brokers" crumb="Compare Brokers" description="Pick up to three brokers and compare fees, platforms and protection side by side." />
        <section className="compare-brokers pt-120 pb-120">
          <div className="container">
            <div className="row g-4">
              <aside className="col-lg-4">
                <div className="box-lg">
                  <h5 className="fw-semibold bb-dashed">Choose Brokers ({selected.length}/3)</h5>
                  <div className="search-bar mb-4">
                    <input type="search" placeholder="Search brokers..." value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search brokers" />
                    <i className="ph ph-magnifying-glass fs-5"></i>
                  </div>
                  <ul className="d-flex flex-column gap-3">
                    {filtered.map(({ image, title }) => (
                      <li key={title}>
                        <div className="custom-checkbox">
                          <input type="checkbox" id={`cmp-${formatString(title)}`} checked={selected.includes(title)} onChange={() => toggle(title)} />
                          <label htmlFor={`cmp-${formatString(title)}`} className="d-flex align-items-center gap-2">
                            <Image src={image} width={28} height={28} alt="" />
                            {title}
                          </label>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
              <div className="col-lg-8">
                <div className="box-lg overflow-x-auto">
                  {shown.length === 0 ? (
                    <p className="m-text mb-0">Select at least one broker to start the comparison.</p>
                  ) : (
                    <table className="w-100" style={{ minWidth: 560 }}>
                      <thead>
                        <tr>
                          <th className="text-start">
                            <p className="fw-semibold mb-0 text-n700">Feature</p>
                          </th>
                          {shown.map(({ image, title }) => (
                            <th key={title} className="text-center">
                              <div className="d-flex flex-column align-items-center gap-2">
                                <Image src={image} width={40} height={40} alt="" />
                                <Link href={`/broker-review/${formatString(title)}`} className="fw-semibold text-n700">
                                  {title}
                                </Link>
                              </div>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <p className="m-text fw-medium mb-0">Rating</p>
                          </td>
                          {shown.map(({ title, rating }) => (
                            <td key={title} className="text-center">
                              <p className="m-text fw-semibold mb-0">{rating}/5</p>
                            </td>
                          ))}
                        </tr>
                        {rows.map(({ label, value }) => (
                          <tr key={label}>
                            <td>
                              <p className="m-text fw-medium mb-0">{label}</p>
                            </td>
                            {shown.map(({ title }) => (
                              <td key={title} className="text-center">
                                <p className="m-text mb-0">{value}</p>
                              </td>
                            ))}
                          </tr>
                        ))}
                        <tr>
                          <td></td>
                          {shown.map(({ title }) => (
                            <td key={title} className="text-center">
                              <a href="#" className="btn btn-secondary btn-sm fw-semibold">
                                Visit Broker
                              </a>
                            </td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  )}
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

export default CompareBrokersTool;
