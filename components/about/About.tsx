import React from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import PageHero from "@/components/shared/PageHero";
import compare1 from "@/public/images/compare-1.png";
import compare2 from "@/public/images/compare-2.png";

const values = [
  { icon: "ph-magnifying-glass", title: "Independent Research", text: "Every prop firm and broker is scored with the same checklist: fees, rules, payout terms, platform quality and user feedback." },
  { icon: "ph-target", title: "Built for Traders", text: "Our calculators and comparison tools help you plan risk and pick an account in minutes, not weeks." },
  { icon: "ph-shield-check", title: "Clear and Honest", text: "We show how we make money. Paid links never change our scores or the order of our lists." },
];

const About = () => {
  return (
    <>
      <Header />
      <main>
        <PageHero title="About Us" crumb="About Us" description="TradeEdge helps traders compare prop firms and brokers, learn the basics and manage risk with free tools." />
        <section className="pt-120 pb-120">
          <div className="container">
            <div className="row g-5 align-items-center">
              <div className="col-lg-6">
                <div className="position-relative">
                  <Image src={compare1} className="img-fluid" alt="" />
                  <Image src={compare2} className="img-fluid position-absolute bottom-0 start-0" style={{ maxWidth: "55%" }} alt="" />
                </div>
              </div>
              <div className="col-lg-6">
                <h2 className="display-4 fw-semibold mb-3 mb-lg-4">Our Commitment to Smarter Trading</h2>
                <p className="m-text mb-4">Welcome to TradeEdge! We help traders find the right prop firm, the right broker and the right plan. Our mission is to give you clear data and free tools, so you can choose with confidence and control your risk.</p>
                <div className="quote mb-4">
                  <p className="l-text fw-medium mb-0">We test the rules, check the fees and show the numbers. No hype. No hidden costs.</p>
                </div>
                <div className="row g-3 mb-4">
                  <div className="col-sm-6">
                    <div className="box-lg d-flex align-items-center gap-3 h-100">
                      <h3 className="fw-semibold mb-0">8</h3>
                      <p className="s-text mb-0">Prop firms reviewed with the same checklist</p>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="box-lg d-flex align-items-center gap-3 h-100">
                      <h3 className="fw-semibold mb-0">12</h3>
                      <p className="s-text mb-0">Trusted brokers compared across five markets</p>
                    </div>
                  </div>
                </div>
                <div className="d-flex flex-wrap gap-3">
                  <Link href="/prop-firms" className="btn btn-secondary fw-semibold">
                    Compare Prop Firms <i className="ph ph-arrow-right"></i>
                  </Link>
                  <Link href="/contact-us" className="btn btn-outline-primary fw-semibold">
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="pt-40 pb-120">
          <div className="container">
            <div className="center-heading mb-60">
              <h2 className="display-4 fw-semibold mb-3">What We Stand For</h2>
              <p className="m-text mb-0">Three rules guide every review, guide and tool on this site.</p>
            </div>
            <div className="row g-4 mb-60">
              {values.map(({ icon, title, text }) => (
                <div key={title} className="col-md-4">
                  <div className="box-lg h-100">
                    <span className="icon-box mb-3">
                      <i className={`ph ${icon}`}></i>
                    </span>
                    <h4 className="fw-semibold mb-2">{title}</h4>
                    <p className="m-text mb-0">{text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="quote">
              <h4 className="fw-semibold mb-2">How We Make Money</h4>
              <p className="m-text mb-2">TradeEdge earns a commission when you open a broker account or buy a prop firm challenge through a link on our site. You pay nothing extra for this, and it never changes our ratings or list order.</p>
              <Link href="/affiliate-disclosure" className="text-primary fw-semibold l-text">
                Read our Affiliate Disclosure <i className="ph ph-arrow-right"></i>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default About;
