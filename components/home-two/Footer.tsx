import Image from "next/image";
import React from "react";
import Logo from "@/public/images/logo.png";
import Link from "next/link";
import NewsletterForm from "../shared/NewsletterForm";

const socials = ["ph-facebook-logo", "ph-twitter-logo", "ph-pinterest-logo", "ph-twitch-logo", "ph-linkedin-logo"];

const Footer = () => {
  return (
    <footer className="footer footer-two pt-120">
      <div className="container">
        <div className="row g-3 pb-120">
          <div className="col-md-6 col-lg-4 d-flex align-items-center">
            <Link href="/" className="d-inline-flex">
              <Image src={Logo} alt="BrokR" />
            </Link>
          </div>
          <div className="col-md-6 col-lg-4 d-flex align-items-center">
            <h4 className="text-white fw-semibold text-center">Get in Touch with Support Team</h4>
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
                <p className="text-white m-text">info@brokr.com</p>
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
                <Link className="menu-link" href="/about-us">
                  About Us
                </Link>
              </li>
              <li>
                <Link className="menu-link" href="/compare-brokers">
                  Broker Comparision
                </Link>
              </li>
              <li>
                <Link className="menu-link" href="/faqs">
                  FAQs
                </Link>
              </li>
              <li>
                <Link className="menu-link" href="/blog">
                  Blog
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-md-6 col-xl-3">
            <h4 className="text-white mb-3 mb-lg-4 fw-semibold">More Link</h4>
            <ul className="d-flex flex-column gap-2 text-n30">
              <li>
                <Link className="menu-link" href="/contact-us">
                  Help &amp; Support
                </Link>
              </li>
              <li>
                <Link className="menu-link" href="/contact-us">
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link className="menu-link" href="/contact-us">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link className="menu-link" href="/contact-us">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link className="menu-link" href="/sign-up">
                  Sign Up
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-md-6 col-xl-3">
            <h4 className="text-white mb-3 mb-lg-4 fw-semibold">Newsletter</h4>
            <p className="text-n30 m-text mb-32">Subscribe our newsletter to get our latest update &amp; news</p>
            <NewsletterForm />
          </div>
        </div>
        <div className="row g-3 g-md-0 copyright">
          <div className="col-md-6">
            <p className="m-text text-n30">
              Copyright © 2024{" "}
              <Link href="/" className="text-secondary">
                BrokR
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
        </div>
      </div>
    </footer>
  );
};

export default Footer;
