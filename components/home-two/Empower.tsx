import Image from "next/image";
import React from "react";
import empower1 from "@/public/images/empower-one.png";
import empower2 from "@/public/images/empower-two.png";
import Link from "next/link";

const Empower = () => {
  return (
    <section className="empowering-investors pt-120 pb-120">
      <div className="container">
        <div className="row">
          <div data-aos="fade-in" className="col-md-5 col-lg-4">
            <Image src={empower1} className="img-fluid" alt="" />
          </div>
          <div data-aos="fade-in" className="col-md-7 col-lg-8">
            <h2 className="display-4 mb-3 mb-lg-4 text-white fw-semibold ps-md-5 ms-md-4 mt-3">Your Edge in Funded Trading Starts Here</h2>
            <div className="d-flex gap-3 gap-xl-5 flex-column flex-lg-row align-items-start">
              <Image src={empower2} className="img-fluid" alt="" />
              <div>
                <p className="m-text text-white mb-40">
                  TradeEdge helps traders pick a prop firm, a broker and a plan with clear data. We test the rules, check the fees and show the numbers that matter. No hype. No hidden costs. Just the facts you need before you pay a challenge fee or open an account.
                </p>
                <div className="mb-40 d-flex align-items-center">
                  <div className="pe-3 pe-xl-4 br-dashed">
                    <p className="l-text fw-medium mb-2 text-white">Prop Firms Reviewed</p>
                    <h2 className="fw-semibold text-white">
                      8<span className="text-secondary">+</span>
                    </h2>
                  </div>
                  <div className="ps-3 ps-xl-4">
                    <p className="l-text fw-medium mb-2 text-white">Brokers Compared</p>
                    <h2 className="fw-semibold text-white">
                      12<span className="text-secondary">+</span>
                    </h2>
                  </div>
                </div>
                <Link href="/compare-prop-firms" className="btn btn-secondary fw-semibold d-inline-flex align-items-center gap-2">
                  Compare Prop Firms <i className="ph ph-arrow-right"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Empower;
