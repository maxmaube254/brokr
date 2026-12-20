import React from "react";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import PageHero from "@/components/shared/PageHero";

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

const LegalPage = ({ title, description, sections }: { title: string; description: string; sections: LegalSection[] }) => {
  return (
    <>
      <Header />
      <main>
        <PageHero title={title} crumb={title} description={description} />
        <section className="pt-120 pb-120">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-9">
                <div className="box-lg legal-content">
                  <p className="s-text mb-0">Last updated: December 2026</p>
                  {sections.map((section) => (
                    <div key={section.heading}>
                      <h3 className="fw-semibold">{section.heading}</h3>
                      {section.paragraphs?.map((text, i) => (
                        <p key={i} className="m-text mb-3">
                          {text}
                        </p>
                      ))}
                      {section.bullets && (
                        <ul>
                          {section.bullets.map((item, i) => (
                            <li key={i} className="m-text">
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                  <p className="m-text mt-4 mb-0">
                    Questions about this page? Send a message from our <a href="/contact-us/">Contact Us</a> page.
                  </p>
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

export default LegalPage;
