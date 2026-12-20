import Image from "next/image";
import React from "react";
import Link from "next/link";
import NewsletterForm from "../shared/NewsletterForm";
import Logo from "../shared/Logo";

const socials = ["ph-facebook-logo", "ph-twitter-logo", "ph-pinterest-logo", "ph-twitch-logo", "ph-linkedin-logo"];

const Footer = () => {
  return (
    <footer className="footer footer-two pt-120">
      <div className="container">
        <div className="row g-3 pb-120">
          <div className="col-md-6 col-lg-4 d-flex align-items-center">
            <Link href="/" className="d-inline-flex">
              <Logo />
            </Link>
          </div>
          <div className="col-md-6 col-lg-4 d-flex align-items-center">
            <h4 className="text-white fw-semibold text-center">Questions about prop firms or brokers?</h4>
          </div>
          <div className="col-md-6 col-lg-4 d-flex justify-content-lg-end">
            <Link href="/contact-us" className="btn btn-secondary fw-semibold d-inline-flex align-items-center gap-2">
              Contact Us <i className="ph ph-arrow-right"></i>
            </Link>
          </div>
        </div>
        <div className="row g-3 pb-120">
          <div className="col-md-6 col-xl-3">
            <h4 className="text-white mb-3 mb-lg-4 fw-semibold">Contact</h4>
            <div className="d-flex flex-column gap-3 text-n30">
              <div className="d-flex align-items-center gap-3">
                <div className="icon-box">
                  <i className="ph ph-phone-call"></i>
                </div>
                <p className="text-white m-text">(316) 555-0116</p>
              </div>
              <div className="d-flex align-items-center gap-3">
                <div className="icon-box">
                  <i className="ph ph-envelope-open"></i>
                </div>
                <p className="text-white m-text">support@tradeedge.com</p>
              </div>
              <div className="d-flex align-items-center gap-3">
                <div className="icon-box">
                  <i className="ph ph-map-pin"></i>
                </div>
                <p className="text-white m-text">123 Main Street, City, Country</p>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-xl-3">
            <h4 className="text-white mb-3 mb-lg-4 fw-semibold">Quick Link</h4>
            <ul className="d-flex flex-column gap-2 text-n30">
              <li>
                <Link className="menu-link" href="/">
                  Home
                </Link>
              </li>
              <li>
                <Link className="menu-link" href="/prop-firms">
                  Prop Firms
                </Link>
              </li>
              <li>
                <Link className="menu-link" href="/brokers">
                  Brokers
                </Link>
              </li>
              <li>
                <Link className="menu-link" href="/tools">
                  Trading Tools
                </Link>
              </li>
              <li>
                <Link className="menu-link" href="/education">
                  Trading Education
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-md-6 col-xl-3">
            <h4 className="text-white mb-3 mb-lg-4 fw-semibold">Learn &amp; Compare</h4>
            <ul className="d-flex flex-column gap-2 text-n30">
              <li>
                <Link className="menu-link" href="/compare-prop-firms">
                  Compare Prop Firms
                </Link>
              </li>
              <li>
                <Link className="menu-link" href="/compare-brokers">
                  Compare Brokers
                </Link>
              </li>
              <li>
                <Link className="menu-link" href="/prop-firm-calculator">
                  Prop Firm Calculator
                </Link>
              </li>
              <li>
                <Link className="menu-link" href="/find-my-match">
                  Find My Match
                </Link>
              </li>
              <li>
                <Link className="menu-link" href="/about-us">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-md-6 col-xl-3">
            <h4 className="text-white mb-3 mb-lg-4 fw-semibold">Newsletter</h4>
            <p className="text-n30 m-text mb-32">Get free prop firm deals, challenge tips and new reviews in your inbox.</p>
            <NewsletterForm />
          </div>
        </div>
        <div className="row g-3">
          <div className="col-12">
            <p className="s-text text-n30 mb-0">
              Affiliate disclosure: TradeEdge may earn a commission when you open an account or buy a challenge through links on this site. This does not change our ratings or rankings. Trading involves risk.
            </p>
          </div>
        </div>
        <div className="row g-3 g-md-0 copyright align-items-center">
          <div className="col-md-6">
            <p className="m-text text-n30 mb-0">
              Copyright © 2026{" "}
              <Link href="/" className="text-secondary">
                TradeEdge
              </Link>
              . All rights reserved.
            </p>
          </div>
          <div className="col-md-6">
            <ul className="social-links-two justify-content-md-end">
              {socials.map((icon) => (
                <li key={icon}>
                  <a href="#" aria-label={icon}>
                    <i className={`ph ${icon}`}></i>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-12 pt-3">
            <div className="d-flex flex-wrap gap-3">
              <Link href="/affiliate-disclosure" className="s-text text-n30">
                Affiliate Disclosure
              </Link>
              <Link href="/privacy-policy" className="s-text text-n30">
                Privacy Policy
              </Link>
              <Link href="/terms-and-conditions" className="s-text text-n30">
                Terms &amp; Conditions
              </Link>
              <Link href="/faqs" className="s-text text-n30">
                FAQs
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
