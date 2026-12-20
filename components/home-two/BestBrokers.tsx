import Image from "next/image";
import React from "react";
import Link from "next/link";
import { formatString } from "@/lib/format";
import type { Broker } from "@/lib/types";

const tabs = [
  { id: "pills-home", tab: "pills-home-tab", label: "Home", icon: "ph-stack-bold" },
  { id: "pills-profile", tab: "pills-profile-tab", label: "Profile", icon: "ph-detective-bold" },
  { id: "pills-contact", tab: "pills-contact-tab", label: "Contact", icon: "ph-chart-pie-bold" },
];

const BestBrokers = ({ brokers }: { brokers: Broker[] }) => {
  return (
    <section className="best-brokers pt-120 pb-120">
      <div className="container">
        <div data-aos="fade-in-down" className="title-section text-center">
          <h2 className="display-4 fw-semibold mb-3 mb-lg-4">Best Brokers by Asset Type in This 2024</h2>
          <p className="l-text mb-60 text-n500">Choosing the right broker is essential for successful trading and investing. At BrokR, we&apos;ve carefully reviewed and selected</p>
        </div>
        <div data-aos="fade-up" className="tabs">
          <ul className="nav nav-pills" id="pills-tab" role="tablist">
            {tabs.map(({ tab, label, icon }, index) => (
              <li key={tab} className="nav-item" role="presentation">
                <button className={`nav-link ${index === 0 ? "active" : ""}`} id={tab} data-bs-toggle="pill" data-bs-target={`#${tab.replace("-tab", "")}`} type="button" role="tab" aria-controls={tab.replace("-tab", "")} aria-selected={index === 0}>
                  <i className={`ph ph-${icon}`}></i> {label}
                </button>
              </li>
            ))}
          </ul>
          <div className="tab-content" id="pills-tabContent">
            {tabs.map(({ id, tab }, index) => (
              <div key={id} className={`tab-pane fade ${index === 0 ? "show active" : ""}`} id={id} role="tabpanel" aria-labelledby={tab}>
                <div className="row g-3 g-xl-4">
                  {brokers.map(({ image, title, summary }) => (
                    <div key={title} className="col-md-6">
                      <Link href={`/broker-review/${formatString(title)}`} className="broker-card d-flex justify-content-between align-items-center">
                        <div className="d-flex gap-3 align-items-center">
                          <div className="img f-center rounded-circle">
                            <Image src={image} width={44} height={44} alt="" />
                          </div>
                          <div>
                            <h4 className="fw-semibold mb-2">{title}</h4>
                            <p className="text-n500">{summary ? summary.slice(0, 70) : "Commission-free trading on stocks and ETFs."}</p>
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
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BestBrokers;
