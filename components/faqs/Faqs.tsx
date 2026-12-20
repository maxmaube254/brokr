import React from "react";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import PageHero from "@/components/shared/PageHero";

const faqs = [
  { q: "How does TradeEdge make money?", a: "We earn a commission when you open a broker account or buy a prop firm challenge through a link on our site. This is free for you, and it never changes our ratings or the order of our lists." },
  { q: "What is a prop firm?", a: "A prop firm (proprietary trading firm) lets you trade firm capital for a fee. You pass an evaluation with a profit target and loss limits, then trade a funded account and keep a share of the profit, often 70% to 95%." },
  { q: "How do I choose a prop firm?", a: "Compare four things: the total funding, the profit split, the challenge fee and the loss rules (daily loss, max loss and payout terms). Use our Compare Prop Firms tool and the Prop Firm Calculator to see the numbers in real money." },
  { q: "Do you test prop firm accounts with real money?", a: "No. We check the public rulebook, the fee page and recent trader feedback. We do not pay for challenges with real money, so always read the current rules on the firm website before you pay." },
  { q: "Is funded trading risky?", a: "Yes. Prop firm challenges are paid evaluations, and most traders do not pass them. You can lose your fee with no return. Only pay for a challenge with money you can afford to lose." },
  { q: "How do you score brokers and prop firms?", a: "We use the same checklist for every firm: fees, rules and payout terms, platform quality, regulation and user feedback. Each firm gets a rating out of 5." },
  { q: "How often do you update firm data?", a: "Our team checks fees, rules and payout terms every month and after any major announcement from a firm. Rules can change at any time, so confirm the current terms before you pay." },
  { q: "Is the information on this site financial advice?", a: "No. Everything on TradeEdge is general information. We do not know your personal goals or risk level. Always do your own research and never risk money you cannot afford to lose." },
];

const Faqs = () => {
  return (
    <>
      <Header />
      <main>
        <PageHero title="FAQs" crumb="FAQs" description="Answers to the most common questions about TradeEdge, prop firms and brokers." />
        <section className="faq pt-120 pb-120">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-9">
                <div className="accordion d-flex flex-column gap-4" id="faqPage">
                  {faqs.map(({ q, a }, i) => (
                    <div key={q} className="accordion-item">
                      <h2 className="accordion-header">
                        <button className={`accordion-button ${i === 0 ? "" : "collapsed"}`} type="button" data-bs-toggle="collapse" data-bs-target={`#faq-${i}`} aria-expanded={i === 0} aria-controls={`faq-${i}`}>
                          {q}
                        </button>
                      </h2>
                      <div id={`faq-${i}`} className={`accordion-collapse collapse ${i === 0 ? "show" : ""}`} data-bs-parent="#faqPage">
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

export default Faqs;
