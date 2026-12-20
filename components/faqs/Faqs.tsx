import React from "react";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import PageHero from "@/components/shared/PageHero";

const faqs = [
  { q: "How do I use your comparison tool?", a: "Open the compare page, pick up to three brokers and review fees, platforms, regulation and user ratings side by side." },
  { q: "Are your comparisons unbiased?", a: "Yes. Rankings use the same criteria for every broker. Some links are affiliate links, but they do not change the scores." },
  { q: "How do you make money?", a: "We may earn a commission when you open an account through a link on our site. This is free for you." },
  { q: "Can I trust the security of your platform?", a: "We never ask for your brokerage password. We only store the details you give us for alerts and saved lists." },
  { q: "How often do you update broker data?", a: "Our team checks fees and product details every month and after any major broker announcement." },
  { q: "Do you recommend specific brokers?", a: "We show the brokers that score highest for each category. The final choice is always yours." },
];

const Faqs = () => {
  return (
    <>
      <Header />
      <main>
        <PageHero title="FAQs" crumb="FAQs" description="Answers to the most common questions about BrokR and our broker data." />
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
