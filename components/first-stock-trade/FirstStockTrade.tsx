import React from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";

const steps = [
  { title: "Pick a Broker", text: "Compare fees, regulation and platform quality. Open a demo account first if you are new." },
  { title: "Open Your Account", text: "Verify your identity, link a bank account and choose the account type that fits your level." },
  { title: "Fund Your Account", text: "Move money from your bank to the broker. Check the deposit fees and processing time." },
  { title: "Place Your First Order", text: "Start small. Choose a simple market order and set a stop-loss before the trade opens." },
];

const guides = [
  { q: "What is a market order?", a: "A market order buys or sells at the next available price. It fills fast, but the final price can differ slightly from the quote." },
  { q: "What is a limit order?", a: "A limit order sets the highest price you will pay or the lowest price you will accept. It gives you price control, but it may not fill." },
  { q: "How much money do I need to start?", a: "Many brokers let you start with a small amount. Only invest money you can afford to lose while you learn." },
  { q: "What is a stop-loss?", a: "A stop-loss closes your position at a price you set. It limits your loss if the market moves against you." },
];

const FirstStockTrade = ({ guide = false }: { guide?: boolean }) => {
  return (
    <>
      <Header />
      <main>
        <section className="hero-breadcrumb-three">
          <div className="container position-relative" style={{ zIndex: 2 }}>
            <div className="row">
              <div className="col-lg-9">
                <h2 className="display-4 text-white fw-semibold mb-3 mb-lg-4">{guide ? "My First Stock Trade Guide" : "My First Stock Trade"}</h2>
                <p className="text-white l-text mb-40">A simple four-step guide to opening an account, placing your first order and managing risk.</p>
                <div className="start-guide-hero d-flex flex-column flex-sm-row align-items-center justify-content-between gap-3">
                  <p className="text-white m-text mb-0 fw-medium">New to investing? Start with a regulated, low-cost broker.</p>
                  <Link href="/best-brokers-one" className="btn btn-secondary fw-semibold flex-shrink-0">
                    See Brokers <i className="ph ph-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="what-expect pt-120 pb-120">
          <div className="container">
            <div className="row g-5 align-items-center">
              <div className="col-lg-6">
                <div className="left-side">
                  <Image src="/images/home-two-success-1.png" className="img-fluid w-100" width={600} height={460} alt="" />
                </div>
              </div>
              <div className="col-lg-6">
                <h2 className="display-4 fw-semibold mb-3 mb-lg-4">What to Expect</h2>
                <p className="m-text mb-4">These four steps apply to almost every online broker. Read each one before you deposit money.</p>
                <div className="start-guide d-flex flex-column gap-4">
                  {steps.map(({ title, text }, i) => (
                    <div key={title} className="d-flex align-items-start gap-3">
                      <span className="number f-center flex-shrink-0 bg-primary text-white rounded-circle" style={{ width: 40, height: 40 }}>
                        <h6 className="fw-semibold text-white mb-0">{String(i + 1).padStart(2, "0")}</h6>
                      </span>
                      <div>
                        <h5 className="fw-semibold mb-2">{title}</h5>
                        <p className="s-text mb-0">{text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="pb-120 trade-guide">
          <div className="container">
            <div className="center-heading mb-60">
              <h2 className="display-4 fw-semibold mb-3">Trade Guide</h2>
              <p className="m-text mb-0">Common questions about orders and risk.</p>
            </div>
            <div className="row justify-content-center">
              <div className="col-lg-9">
                <div className="accordion d-flex flex-column gap-3" id="tradeGuide">
                  {guides.map(({ q, a }, i) => (
                    <div key={q} className="accordion-item">
                      <h2 className="accordion-header">
                        <button className={`accordion-button ${i === 0 ? "" : "collapsed"}`} type="button" data-bs-toggle="collapse" data-bs-target={`#guide-${i}`} aria-expanded={i === 0} aria-controls={`guide-${i}`}>
                          {q}
                        </button>
                      </h2>
                      <div id={`guide-${i}`} className={`accordion-collapse collapse ${i === 0 ? "show" : ""}`} data-bs-parent="#tradeGuide">
                        <div className="accordion-body">{a}</div>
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

export default FirstStockTrade;
