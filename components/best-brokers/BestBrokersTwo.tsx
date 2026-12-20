import React from "react";
import Image from "next/image";
import Link from "next/link";
import { formatString } from "@/lib/format";
import type { Broker } from "@/lib/types";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import TrustedPartner from "@/components/shared/TrustedPartner";

const BestBrokersTwo = ({ brokers }: { brokers: Broker[] }) => {
  return (
    <>
      <Header />
      <main>
        <section className="hero-breadcrumb-two position-relative">
          <div className="container pt-120 pb-120 position-relative" style={{ zIndex: 2 }}>
            <div className="row">
              <div className="col-lg-8">
                <h2 className="display-4 text-white fw-semibold mb-3 mb-lg-4">Best Brokers by Country</h2>
                <p className="text-white l-text mb-40">Compare regulated brokers recommended for your country. Rankings use fees, platform quality, investor protection and user feedback.</p>
                <Link href="/compare-brokers" className="btn btn-secondary fw-semibold d-inline-flex align-items-center gap-2">
                  Compare Brokers <i className="ph ph-arrow-right"></i>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section className="pt-120 pb-120">
          <div className="container">
            <div className="tabs mb-60">
              <ul className="nav nav-pills justify-content-center" role="tablist">
                {["United States", "United Kingdom", "Australia", "United Arab Emirates", "Germany"].map((country, i) => (
                  <li key={country} className="nav-item" role="presentation">
                    <button className={`nav-link ${i === 0 ? "active" : ""}`} type="button">
                      <i className="ph ph-globe-bold"></i> {country}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="row g-4">
              {brokers.map(({ image, title, summary }) => (
                <div key={title} className="col-md-6 col-xxl-4">
                  <Link href={`/broker-review/${formatString(title)}`} className="broker-card style-two d-flex justify-content-between align-items-center h-100">
                    <div className="d-flex gap-3 align-items-center">
                      <div className="img f-center rounded-circle">
                        <Image src={image} width={40} height={40} alt="" />
                      </div>
                      <div>
                        <h4 className="fw-semibold mb-2">{title}</h4>
                        <p className="text-n500">{summary}</p>
                      </div>
                    </div>
                    <span className="arrow-btn text-secondary fs-4 f-center rounded-circle border border-secondary">
                      <i className="ph ph-arrow-up-right"></i>
                    </span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
        <TrustedPartner />
      </main>
      <Footer />
    </>
  );
};

export default BestBrokersTwo;
