import React from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import PageHero from "@/components/shared/PageHero";
import TrustedPartner from "@/components/shared/TrustedPartner";
import compare1 from "@/public/images/compare-1.png";
import compare2 from "@/public/images/compare-2.png";

const values = [
  { icon: "ph-magnifying-glass", title: "Unbiased Research", text: "Every broker is scored with the same criteria: fees, platform, regulation and user feedback." },
  { icon: "ph-users-three", title: "Built for Investors", text: "Our tools help you compare options in minutes and choose a broker that fits your goals." },
  { icon: "ph-shield-check", title: "Clear and Honest", text: "We show how we make money and keep affiliate links separate from our ratings." },
];

const About = () => {
  return (
    <>
      <Header />
      <main>
        <PageHero title="About Us" crumb="About Us" description="BrokR helps investors compare brokers with clear data, unbiased reviews and practical tools." />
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
                <h2 className="display-4 fw-semibold mb-3 mb-lg-4">Our Commitment to Your Success</h2>
                <p className="m-text mb-4">Welcome to BrokR! We are dedicated to changing the way you find and compare brokers. Our mission is to give you the data and tools to choose with confidence.</p>
                <div className="quote mb-4">
                  <p className="l-text fw-medium mb-0">BrokR helps you pick the best broker platform, in a simple, personalized process taking just a few clicks.</p>
                </div>
                <div className="row g-3 mb-4">
                  <div className="col-sm-6">
                    <div className="box-lg d-flex align-items-center gap-3">
                      <h3 className="fw-semibold mb-0">10+</h3>
                      <p className="s-text mb-0">Years matching people with trusted brokers</p>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="box-lg d-flex align-items-center gap-3">
                      <h3 className="fw-semibold mb-0">2.7k</h3>
                      <p className="s-text mb-0">Matches made in the last 6 months</p>
                    </div>
                  </div>
                </div>
                <div className="d-flex flex-wrap gap-3">
                  <Link href="/compare-brokers" className="btn btn-secondary fw-semibold">
                    Compare Brokers <i className="ph ph-arrow-right"></i>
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
              <p className="m-text mb-0">Three rules guide every review and tool on this site.</p>
            </div>
            <div className="row g-4">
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
          </div>
        </section>
        <TrustedPartner />
      </main>
      <Footer />
    </>
  );
};

export default About;
