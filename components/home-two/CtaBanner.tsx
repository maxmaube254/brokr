import Image from "next/image";
import React from "react";
import appImg from "@/public/images/home-two-app.png";
import check from "@/public/images/check.png";
import NewsletterForm from "@/components/shared/NewsletterForm";

const CtaBanner = () => {
  return (
    <section className="download-apps home-two-app mx-2">
      <div className="inner py-4">
        <div className="container">
          <div className="row gy-5 align-items-center">
            <div data-aos="zoom-in" className="col-lg-6 col-xl-5">
              <Image src={appImg} alt="" />
            </div>
            <div data-aos="zoom-in" className="col-lg-6 col-xl-6 offset-xl-1">
              <h2 className="display-4 fw-semibold text-white mb-3 mb-xl-4">Free Prop Firm Deals &amp; Trading Playbook</h2>
              <p className="l-text mb-3 mb-lg-4 text-white">Join our free newsletter. Get prop firm discount codes, new reviews and short risk tips. No spam. Unsubscribe at any time.</p>
              <div className="mb-40 d-flex align-items-center">
                <div className="pe-3 pe-xl-4 br-dashed text-white">
                  <p className="l-text text-white fw-medium mb-2">Free Guides</p>
                  <h2 className="fw-semibold text-white">
                    9<span className="text-secondary">+</span>
                  </h2>
                </div>
                <ul className="d-flex flex-column text-white gap-2 ps-3 ps-xl-4">
                  <li className="d-flex align-items-center gap-2">
                    <Image src={check} alt="" />
                    <p className="l-text text-white fw-medium mb-0">Prop Firm Discount Codes</p>
                  </li>
                  <li className="d-flex align-items-center gap-2">
                    <Image src={check} alt="" />
                    <p className="l-text text-white fw-medium mb-0">New Prop Firm Reviews</p>
                  </li>
                  <li className="d-flex align-items-center gap-2">
                    <Image src={check} alt="" />
                    <p className="l-text text-white fw-medium mb-0">Weekly Risk Management Tips</p>
                  </li>
                </ul>
              </div>
              <div className="newsletter-band">
                <NewsletterForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaBanner;
