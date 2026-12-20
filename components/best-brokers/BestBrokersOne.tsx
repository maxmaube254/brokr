import React from "react";
import Image from "next/image";
import Link from "next/link";
import { formatString } from "@/lib/format";
import type { Broker } from "@/lib/types";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import PageHero from "@/components/shared/PageHero";

const BestBrokersOne = ({ brokers }: { brokers: Broker[] }) => {
  return (
    <>
      <Header />
      <main>
        <PageHero title="Best Brokers" crumb="Best Brokers" description="Browse our curated lists of trusted brokers for stocks, forex, CFD, crypto and more." />
        <section className="pt-120 pb-120">
          <div className="container">
            <div className="row g-4">
              <aside className="col-lg-4 col-xl-3">
                <div className="filter">
                  <div className="inner">
                    <form className="search mb-4">
                      <input type="search" placeholder="Search broker..." aria-label="Search broker" />
                      <button type="button" aria-label="Search">
                        <i className="ph ph-magnifying-glass"></i>
                      </button>
                    </form>
                    <h5 className="fw-semibold bb-dashed">Categories</h5>
                    <ul className="d-flex flex-column gap-2 mb-4">
                      {["Best Stock Brokers", "Best Forex Brokers", "Best CFD Brokers", "Best Crypto Brokers", "Best Brokers for Beginners"].map((item, i) => (
                        <li key={item}>
                          <div className="custom-checkbox">
                            <input type="checkbox" id={`cat-${i}`} defaultChecked={i === 0} />
                            <label htmlFor={`cat-${i}`}>{item}</label>
                          </div>
                        </li>
                      ))}
                    </ul>
                    <h5 className="fw-semibold bb-dashed">Minimum Rating</h5>
                    <ul className="d-flex flex-column gap-2">
                      {["4.5 and above", "4.0 and above", "3.5 and above"].map((item, i) => (
                        <li key={item}>
                          <div className="custom-checkbox">
                            <input type="checkbox" id={`rating-${i}`} defaultChecked={i === 0} />
                            <label htmlFor={`rating-${i}`}>{item}</label>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </aside>
              <div className="col-lg-8 col-xl-9">
                <div className="row g-4">
                  {brokers.map(({ image, rating, title, users, summary }) => (
                    <div key={title} className="col-md-6">
                      <div className="broker-box h-100">
                        <div className="inner">
                          <div className="d-flex align-items-center gap-3 bb-n40">
                            <div className="img f-center">
                              <Image width="52" height="52" src={image} alt="" />
                            </div>
                            <div>
                              <h4 className="fw-semibold mb-2">{title}</h4>
                              <div className="d-flex align-items-center gap-1">
                                <span className="text-secondary d-flex align-items-center fs-5">
                                  <i className="ph ph-star-fill"></i>
                                </span>
                                <p className="l-text fw-medium">{rating}/5</p>
                              </div>
                            </div>
                          </div>
                          <p className="m-text mb-3">
                            <span className="fw-medium">{users}</span> people chose this broker
                          </p>
                          <p className="s-text mb-3">{summary}</p>
                          <div className="d-flex gap-3 align-items-center mt-auto">
                            <a href="#" className="btn btn-secondary btn-sm fw-semibold">
                              Visit Broker
                            </a>
                            <Link href={`/broker-review/${formatString(title)}`} className="text-primary fw-semibold l-text">
                              Read Review <i className="ph ph-arrow-right"></i>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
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

export default BestBrokersOne;
