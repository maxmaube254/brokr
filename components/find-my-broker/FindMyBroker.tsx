"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatString } from "@/lib/format";
import type { Broker } from "@/lib/types";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import PageHero from "@/components/shared/PageHero";

const steps = ["Goal", "Experience", "Assets", "Matches"];

const FindMyBroker = ({ brokers }: { brokers: Broker[] }) => {
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState("stocks");
  const [experience, setExperience] = useState("beginner");

  return (
    <>
      <Header />
      <main className="find-broker">
        <section className="hero-breadcrumb-three">
          <div className="container position-relative" style={{ zIndex: 2 }}>
            <div className="center-heading">
              <h2 className="display-4 text-white fw-semibold mb-3 mb-lg-4">Find My Broker</h2>
              <p className="text-white l-text mb-0">Answer three short questions and get a shortlist of brokers that fit your needs.</p>
            </div>
          </div>
        </section>
        <div className="container">
          <div className="steps mb-60">
            <div className="inner">
              {steps.map((label, i) => (
                <div key={label} className="step-box">
                  <div className={`icon f-center ${i <= step ? "check" : "empty"}`}>
                    <span></span>
                    <i className="ph ph-check"></i>
                  </div>
                  <p className={`m-text mb-0 ${i <= step ? "fw-semibold text-n700" : ""}`}>{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="row justify-content-center pb-120">
            <div className="col-lg-8">
              <div className="box-lg">
                {step === 0 && (
                  <>
                    <h4 className="fw-semibold mb-3">What is your main goal?</h4>
                    <div className="d-flex flex-column gap-3 mb-4">
                      {[
                        { value: "stocks", label: "Buy stocks and ETFs" },
                        { value: "forex", label: "Trade forex" },
                        { value: "crypto", label: "Buy crypto" },
                      ].map((o) => (
                        <label key={o.value} className="box d-flex align-items-center gap-3 cursor-pointer">
                          <input type="radio" name="goal" checked={goal === o.value} onChange={() => setGoal(o.value)} />
                          <span className="m-text fw-medium">{o.label}</span>
                        </label>
                      ))}
                    </div>
                    <button className="btn btn-secondary fw-semibold" onClick={() => setStep(1)}>
                      Next Step <i className="ph ph-arrow-right"></i>
                    </button>
                  </>
                )}
                {step === 1 && (
                  <>
                    <h4 className="fw-semibold mb-3">How much trading experience do you have?</h4>
                    <div className="d-flex flex-column gap-3 mb-4">
                      {[
                        { value: "beginner", label: "Beginner" },
                        { value: "intermediate", label: "Intermediate" },
                        { value: "advanced", label: "Advanced" },
                      ].map((o) => (
                        <label key={o.value} className="box d-flex align-items-center gap-3 cursor-pointer">
                          <input type="radio" name="experience" checked={experience === o.value} onChange={() => setExperience(o.value)} />
                          <span className="m-text fw-medium">{o.label}</span>
                        </label>
                      ))}
                    </div>
                    <div className="d-flex gap-3">
                      <button className="btn btn-outline-secondary fw-semibold" onClick={() => setStep(0)}>
                        Back
                      </button>
                      <button className="btn btn-secondary fw-semibold" onClick={() => setStep(2)}>
                        Next Step <i className="ph ph-arrow-right"></i>
                      </button>
                    </div>
                  </>
                )}
                {step >= 2 && (
                  <>
                    <h4 className="fw-semibold mb-2">Your Matches</h4>
                    <p className="m-text mb-4">
                      Goal: <span className="fw-medium text-n700">{goal}</span> • Experience: <span className="fw-medium text-n700">{experience}</span>
                    </p>
                    <div className="d-flex flex-column gap-3 mb-4">
                      {brokers.slice(0, 4).map(({ image, title, rating }) => (
                        <div key={title} className="bar d-flex flex-wrap align-items-center justify-content-between gap-3">
                          <div className="d-flex align-items-center gap-3">
                            <Image src={image} width={40} height={40} alt="" />
                            <div>
                              <h5 className="fw-semibold mb-1">{title}</h5>
                              <p className="s-text mb-0">Rating {rating}/5</p>
                            </div>
                          </div>
                          <Link href={`/broker-review/${formatString(title)}`} className="btn btn-secondary btn-sm fw-semibold">
                            View Review <i className="ph ph-arrow-right"></i>
                          </Link>
                        </div>
                      ))}
                    </div>
                    <button className="btn btn-outline-secondary fw-semibold" onClick={() => setStep(0)}>
                      Start Again
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default FindMyBroker;
