"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import logo from "@/public/images/logo.png";
import brokerCat1 from "@/public/images/broker-category/broker-category-1.png";
import brokerCat2 from "@/public/images/broker-category/broker-category-2.png";
import brokerCat3 from "@/public/images/broker-category/broker-category-3.png";
import brokerCat4 from "@/public/images/broker-category/broker-category-4.png";
import brokerCat5 from "@/public/images/broker-category/broker-category-5.png";
import brokerCat6 from "@/public/images/broker-category/broker-category-6.png";
import brokerCat7 from "@/public/images/broker-category/broker-category-7.png";
import brokerCat8 from "@/public/images/broker-category/broker-category-8.png";
import brokerCat9 from "@/public/images/broker-category/broker-category-9.png";
import brokerCat10 from "@/public/images/broker-category/broker-category-10.png";
import usa from "@/public/images/country/usa.png";
import australia from "@/public/images/country/australia.png";
import germany from "@/public/images/country/germany.png";
import uae from "@/public/images/country/uae.png";
import uk from "@/public/images/country/uk.png";
import Link from "next/link";
import OutsideClickHandler from "react-outside-click-handler";
import user from "@/public/images/user/user-1.png";

const categories = [
  { image: brokerCat1, title: "Best Stock Brokers" },
  { image: brokerCat2, title: "Best Forex Brokers" },
  { image: brokerCat3, title: "Best CFD Brokers" },
  { image: brokerCat4, title: "Best Brokers for Beginners" },
  { image: brokerCat5, title: "Best Stock Trading Apps" },
  { image: brokerCat6, title: "Best discount brokers" },
  { image: brokerCat7, title: "Best Crypto Brokers" },
  { image: brokerCat8, title: "Best Futures Brokers" },
  { image: brokerCat9, title: "Best Brokers for bonds" },
  { image: brokerCat10, title: "Best low spread forex brokers" },
];

const countries = [
  { image: usa, title: "United States" },
  { image: uk, title: "United Kingdom" },
  { image: australia, title: "Autralia" },
  { image: uae, title: "United Arab Emirates" },
  { image: germany, title: "Germany" },
];

const reviewGroups = [
  { heading: "Best stock brokers", items: ["Charles Schwab", "Fidelity Investments", "TD Ameeritrade", "E Trade", "Interactive Brokers"] },
  { heading: "Best forex brokers", items: ["IG Group", "Oanda", "Forex.com", "CMC Markets", "Saxo Bank"] },
  { heading: "Best CFD brokers", items: ["Plus500", "IG Group", "CMC Markets", "eToro", "Saxo Bank"] },
  { heading: "Best crypto brokers", items: ["Coinbase", "Binance", "Kraken", "Gemini", "Revolut"] },
  { heading: "Best futures brokers", items: ["TD Ameritrade", "Interactive Brokers", "TradeStation", "E Trade", "NinjaTrader"] },
];

const tools = [
  { href: "/find-my-broker", label: "Find My broker" },
  { href: "/compare-brokers", label: "Compare brokers" },
  { href: "/brokerage-fee-calculator", label: "Stock fee calculator" },
  { href: "/fx-fee-calculator", label: "FX fee calculator" },
  { href: "/my-first-stock-trade", label: "My First Stock Trade" },
  { href: "/asset-compass", label: "Asset Compass" },
  { href: "/scam-broker-shield", label: "Scam Broker Shield" },
];

const pages = [
  { href: "/about-us", label: "About Us" },
  { href: "/blog", label: "Blog" },
  { href: "/blog/top-10-brokers-for-beginner-investors-in-2024", label: "Blog Details" },
  { href: "/contact-us", label: "Contact Us" },
  { href: "/best-brokers-one", label: "Best Brokers 1" },
  { href: "/best-brokers-two", label: "Best Brokers 2" },
  { href: "/faqs", label: "Faqs" },
  { href: "/sign-in", label: "Sign In" },
  { href: "/sign-up", label: "Sign Up" },
];

const SiteHeader = () => {
  const [megaMenu, setMegaMenu] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const dropdownItems = document.querySelectorAll(".dropdown-item");
    const handleItemClick = (event: Event) => {
      const current = event.currentTarget as HTMLElement;
      const submenu = current.querySelector(".dropdown-list");
      if (submenu) {
        const allSubmenus = document.querySelectorAll(".dropdown-item .dropdown-list");
        allSubmenus.forEach((sub) => {
          if (sub !== submenu) sub.classList.remove("active");
        });
        submenu.classList.toggle("active");
      }
    };
    dropdownItems.forEach((item) => item.addEventListener("click", handleItemClick));
    return () => dropdownItems.forEach((item) => item.removeEventListener("click", handleItemClick));
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const headerClass = `header header-two header-three border-bottom-0 ${scrolled ? "scrolled" : ""}`;

  return (
    <header className={headerClass}>
      <div className="header-container">
        <div className="d-flex gap-2 gap-lg-3 gap-xxxl-4 justify-content-between">
          <Link href="/" className="d-flex align-items-center">
            <Image src={logo} alt="site logo" priority />
          </Link>
          <OutsideClickHandler onOutsideClick={() => setMegaMenu(false)}>
            <div className="brokers-dropdown">
              <div className="d-flex gap-2 align-items-center brokers-dropdown-btn" onClick={() => setMegaMenu(!megaMenu)}>
                <i className="ph ph-squares-four"></i>
                <span className="font-medium d-none d-md-block text-white">Best Brokers</span>
                <i className="ph ph-caret-down d-none d-md-block"></i>
              </div>
              <div className={`best-brokers-mega-menu ${megaMenu ? "active" : ""}`}>
                <div className="container-fluid mx-auto">
                  <div className="row justify-content-between">
                    <div className="category col-lg-8 col-xl-9">
                      <h5 className="fw-semibold mb-4 text-capitalize">Best brokers by categories</h5>
                      <div className="row g-2 g-md-3 gx-xl-4">
                        {categories.map(({ image, title }) => (
                          <div key={title} onClick={() => setMegaMenu(false)} className="col-12 col-sm-6">
                            <Link href="/best-brokers-one" className="category-item">
                              <Image src={image} alt="" />
                              <p className="m-text fw-medium">{title}</p>
                            </Link>
                          </div>
                        ))}
                        <div className="col-12">
                          <Link className="d-flex align-items-center fw-semibold text-primary gap-2" href="/best-brokers-one">
                            BrokR Awards 2024 <i className="ph ph-arrow-right"></i>
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="country col-lg-4 col-xl-3">
                      <h5 className="fw-semibold mb-4 text-capitalize">country recommendation</h5>
                      <div className="country-list">
                        {countries.map(({ image, title }) => (
                          <Link key={title} onClick={() => setMegaMenu(false)} href="/best-brokers-two" className="country-item">
                            <Image src={image} alt="" />
                            <p>{title}</p>
                          </Link>
                        ))}
                      </div>
                      <div className="mt-4">
                        <Link className="d-flex align-items-center fw-semibold text-primary gap-2" href="/best-brokers-two">
                          More Countries <i className="ph ph-arrow-right"></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </OutsideClickHandler>
        </div>

        <div className="d-flex gap-2 gap-lg-3 gap-xxxl-4 align-items-center">
          <ul className={`menu ${mobileMenu ? "active" : ""}`}>
            <Link href="/" className="d-flex mb-4 d-xl-none px-2 pt-2">
              <Image src={logo} alt="site logo" />
            </Link>
            <button onClick={() => setMobileMenu(false)} className="close-btn bg-transparent border-0 position-absolute" aria-label="Close menu">
              <i className="ph ph-x"></i>
            </button>
            <li>
              <Link href="/" className="dropdown-item d-inline-flex text-white fw-medium">
                Home
              </Link>
            </li>
            <li className="broker-review dropdown-item">
              <button className="broker-review-dropdown-btn">
                Broker Reviews <i className="ph ph-caret-down"></i>
              </button>
              <div className="broker-review-mega-menu dropdown-list">
                <div className="row g-4">
                  {reviewGroups.map((group) => (
                    <div key={group.heading} className="col-12 col-xl-3 col-xxl-5col">
                      <h5 className="mb-3 mb-lg-4 fw-semibold">{group.heading}</h5>
                      <ul>
                        {group.items.map((item) => (
                          <li key={item} onClick={() => setMobileMenu(false)}>
                            <Link className="menu-link blue" href="/broker-review/oanda">
                              {item}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <Link className="d-flex align-items-center fw-semibold text-primary gap-2" href="/best-brokers-one">
                  More Broker Reviews <i className="ph ph-arrow-right"></i>
                </Link>
              </div>
            </li>
            <li className="dropdown-item">
              <button>
                Tools <i className="ph ph-caret-down"></i>
              </button>
              <ul className="dropdown-list">
                {tools.map(({ href, label }) => (
                  <li key={href} onClick={() => setMobileMenu(false)}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
              </ul>
            </li>
            <li className="dropdown-item">
              <button>
                Pages <i className="ph ph-caret-down"></i>
              </button>
              <ul className="dropdown-list">
                {pages.map(({ href, label }) => (
                  <li key={href} onClick={() => setMobileMenu(false)}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
          <div onClick={() => setMobileMenu(false)} className="menu-overlay d-xl-none"></div>
          <form className="search">
            <input placeholder="Search" type="search" aria-label="Search" />
            <button className="search-btn" aria-label="Search">
              <i className="ph ph-magnifying-glass-bold"></i>
            </button>
          </form>
        </div>

        <div className="d-flex menu-dropdown-container">
          <OutsideClickHandler onOutsideClick={() => setMobileSearch(false)}>
            <div className="search-mobile d-xxl-none">
              <button onClick={() => setMobileSearch(!mobileSearch)} className="mobile-search-btn" aria-label="Open search">
                <i className="ph ph-magnifying-glass"></i>
              </button>
              <form className={`mobile-search-form ${mobileSearch ? "active" : ""}`}>
                <input placeholder="Search" type="search" aria-label="Search" />
                <span>
                  <i className="ph ph-magnifying-glass-bold"></i>
                </span>
              </form>
            </div>
          </OutsideClickHandler>
          <div className="language-dropdown dropdown d-sm-flex d-none">
            <button data-bs-toggle="dropdown" className="globe-btn" aria-label="Language">
              <i className="ph ph-globe"></i>
            </button>
            <ul className="dropdown-menu">
              <li>
                <Link href="/">English</Link>
              </li>
              <li>
                <Link href="/">Arabic</Link>
              </li>
              <li>
                <Link href="/">German</Link>
              </li>
              <li>
                <Link href="/">French</Link>
              </li>
            </ul>
          </div>
          <div className="position-relative compare-link d-sm-flex d-none">
            <Link href="/compare-brokers" className="link cursor-pointer" aria-label="Compare brokers">
              <i className="ph ph-arrows-left-right"></i>
            </Link>
            <span>1</span>
          </div>
          <div className="profile-dropdown dropdown">
            <button data-bs-toggle="dropdown" className="profile-dropdown-btn" aria-label="Account">
              <i className="ph ph-user-circle"></i>
            </button>
            <ul className="dropdown-menu shadow">
              <li className="user-info border-bottom pb-3 mb-3 d-flex align-items-start gap-2">
                <Image src={user} className="rounded-circle" width={48} height={48} alt="" />
                <div>
                  <h5 className="h5 mb-1">Peter Parker</h5>
                  <p className="s-text">Los Angeles, CA</p>
                </div>
              </li>
              <li>
                <Link className="d-flex align-items-center gap-2" href="/sign-in">
                  <i className="ph fs-5 ph-user-circle-fill"></i>
                  My Account
                </Link>
              </li>
              <li>
                <Link className="d-flex align-items-center gap-2" href="/best-brokers-one">
                  <i className="ph fs-5 ph-heart"></i>
                  Favorites
                </Link>
              </li>
              <li>
                <Link className="d-flex align-items-center gap-2" href="/contact-us">
                  <i className="ph fs-5 ph-lifebuoy"></i>
                  Help Center
                </Link>
              </li>
              <li>
                <Link className="d-flex align-items-center gap-2" href="/sign-in">
                  <i className="ph fs-5 ph-gear"></i>
                  Settings
                </Link>
              </li>
              <li>
                <Link className="d-flex align-items-center gap-2" href="/sign-in">
                  <i className="ph fs-5 ph-sign-out"></i>
                  Logout
                </Link>
              </li>
            </ul>
          </div>
          <Link href="/compare-brokers" className="btn cursor-pointer fw-semibold d-none d-lg-flex btn-secondary align-items-center gap-2">
            Match Me <i className="ph ph-arrow-right"></i>
          </Link>
          <button className="d-xl-none mobile-menu-btn" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Open menu">
            <i className="ph ph-list"></i>
          </button>
        </div>
      </div>
    </header>
  );
};

export default SiteHeader;
