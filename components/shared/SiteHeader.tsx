"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import OutsideClickHandler from "react-outside-click-handler";
import Logo from "./Logo";
import firmLogo1 from "@/public/images/prop-firms/ftmo.png";
import firmLogo2 from "@/public/images/prop-firms/fundednext.png";
import firmLogo3 from "@/public/images/prop-firms/the5ers.png";
import firmLogo4 from "@/public/images/prop-firms/e8-markets.png";
import firmLogo5 from "@/public/images/prop-firms/topstep.png";
import firmLogo6 from "@/public/images/prop-firms/apex-trader-funding.png";
import firmLogo7 from "@/public/images/prop-firms/funded-trading-plus.png";
import firmLogo8 from "@/public/images/prop-firms/goat-funded-trader.png";

const propFirmMenu = [
  { image: firmLogo1, slug: "ftmo", title: "FTMO" },
  { image: firmLogo2, slug: "fundednext", title: "FundedNext" },
  { image: firmLogo3, slug: "the5ers", title: "The5ers" },
  { image: firmLogo4, slug: "e8-markets", title: "E8 Markets" },
  { image: firmLogo5, slug: "topstep", title: "Topstep" },
  { image: firmLogo6, slug: "apex-trader-funding", title: "Apex Trader Funding" },
  { image: firmLogo7, slug: "funded-trading-plus", title: "Funded Trading Plus" },
  { image: firmLogo8, slug: "goat-funded-trader", title: "Goat Funded Trader" },
];

const brokerGroups = [
  {
    heading: "Forex brokers",
    items: [
      { label: "OANDA", slug: "oanda" },
      { label: "Pepperstone", slug: "pepperstone" },
      { label: "IC Markets", slug: "ic-markets" },
      { label: "XM", slug: "xm" },
    ],
  },
  {
    heading: "Stock brokers",
    items: [
      { label: "Interactive Brokers", slug: "interactive-brokers" },
      { label: "Charles Schwab", slug: "schwab" },
    ],
  },
  {
    heading: "CFD & crypto",
    items: [
      { label: "eToro", slug: "etoro" },
      { label: "Plus500", slug: "plus500" },
      { label: "Kraken", slug: "kraken" },
      { label: "Coinbase", slug: "coinbase" },
    ],
  },
  {
    heading: "Futures brokers",
    items: [
      { label: "NinjaTrader", slug: "ninjatrader" },
      { label: "Admirals", slug: "admirals" },
    ],
  },
];

const toolLinks = [
  { href: "/tools", label: "All Trading Tools" },
  { href: "/compare-brokers", label: "Compare Brokers" },
  { href: "/compare-prop-firms", label: "Compare Prop Firms" },
  { href: "/prop-firm-calculator", label: "Prop Firm Calculator" },
  { href: "/position-size-calculator", label: "Position Size Calculator" },
  { href: "/fx-fee-calculator", label: "FX Fee Calculator" },
  { href: "/brokerage-fee-calculator", label: "Stock Fee Calculator" },
  { href: "/find-my-match", label: "Find My Match" },
  { href: "/scam-broker-shield", label: "Scam Shield" },
];

const educationLinks = [
  { href: "/education", label: "Education Hub" },
  { href: "/education/how-prop-firms-work", label: "How Prop Firms Work" },
  { href: "/education/how-to-pass-a-prop-firm-challenge", label: "Pass a Prop Firm Challenge" },
  { href: "/education/position-sizing-basics", label: "Position Sizing Basics" },
  { href: "/education/prop-firm-rules-explained", label: "Prop Firm Rules Explained" },
];

const SiteHeader = () => {
  const router = useRouter();
  const [megaMenu, setMegaMenu] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState("");
  const [mobileQuery, setMobileQuery] = useState("");

  useEffect(() => {
    const dropdownItems = document.querySelectorAll(".dropdown-item");

    const handleItemClick = (event: Event) => {
      const current = event.currentTarget as HTMLElement;
      const submenu = current.querySelector(".dropdown-list");
      if (submenu) {
        const allSubmenus = document.querySelectorAll(".dropdown-item .dropdown-list");
        allSubmenus.forEach((sub) => {
          if (sub !== submenu) {
            sub.classList.remove("active");
          }
        });
        submenu.classList.toggle("active");
      }
    };

    dropdownItems.forEach((item) => {
      item.addEventListener("click", handleItemClick);
    });

    return () => {
      dropdownItems.forEach((item) => {
        item.removeEventListener("click", handleItemClick);
      });
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const headerClass = `header header-two header-three border-bottom-0 ${scrolled ? "scrolled" : ""}`;

  const goSearch = (event: React.FormEvent, value: string) => {
    event.preventDefault();
    const q = value.trim();
    setMobileSearch(false);
    setMobileMenu(false);
    router.push(q ? `/search/?q=${encodeURIComponent(q)}` : "/search/");
  };

  return (
    <header className={headerClass}>
      <div className="header-container">
        <div className="d-flex gap-2 gap-lg-3 gap-xxxl-4 align-items-center">
          <Link href="/" className="d-flex align-items-center">
            <Logo />
          </Link>
          <OutsideClickHandler onOutsideClick={() => setMegaMenu(false)}>
            <div className="brokers-dropdown">
              <div className="d-flex gap-2 align-items-center brokers-dropdown-btn" onClick={() => setMegaMenu(!megaMenu)}>
                <i className="ph ph-squares-four"></i>
                <span className="font-medium d-none d-md-block text-white">Prop Firms</span>
                <i className="ph ph-caret-down d-none d-md-block"></i>
              </div>

              <div className={`best-brokers-mega-menu ${megaMenu ? "active" : ""}`}>
                <div className="container-fluid mx-auto">
                  <div className="row justify-content-between">
                    <div className="category col-lg-8 col-xl-9">
                      <h5 className="fw-semibold mb-4 text-capitalize">Top prop firms</h5>
                      <div className="row g-2 g-md-3 gx-xl-4">
                        {propFirmMenu.map(({ image, slug, title }) => (
                          <div key={slug} onClick={() => setMegaMenu(false)} className="col-12 col-sm-6">
                            <Link href={`/prop-firms/${slug}`} className="category-item">
                              <Image src={image} alt="" width={40} height={40} />
                              <p className="m-text fw-medium">{title}</p>
                            </Link>
                          </div>
                        ))}
                        <div className="col-12">
                          <Link className="d-flex align-items-center fw-semibold text-primary gap-2" href="/prop-firms" onClick={() => setMegaMenu(false)}>
                            All Prop Firm Reviews <i className="ph ph-arrow-right"></i>
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="country col-lg-4 col-xl-3">
                      <h5 className="fw-semibold mb-4 text-capitalize">Get funded faster</h5>
                      <div className="country-list">
                        <Link onClick={() => setMegaMenu(false)} href="/compare-prop-firms" className="country-item">
                          <i className="ph ph-arrows-left-right fs-4 text-primary"></i>
                          <p>Compare Prop Firms</p>
                        </Link>
                        <Link onClick={() => setMegaMenu(false)} href="/prop-firm-calculator" className="country-item">
                          <i className="ph ph-calculator fs-4 text-primary"></i>
                          <p>Prop Firm Calculator</p>
                        </Link>
                        <Link onClick={() => setMegaMenu(false)} href="/position-size-calculator" className="country-item">
                          <i className="ph ph-scales fs-4 text-primary"></i>
                          <p>Position Size Calculator</p>
                        </Link>
                        <Link onClick={() => setMegaMenu(false)} href="/find-my-match" className="country-item">
                          <i className="ph ph-target fs-4 text-primary"></i>
                          <p>Find My Match</p>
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
            <Link href="/" className="d-flex mb-4 d-xl-none px-2 pt-2" onClick={() => setMobileMenu(false)}>
              <Logo />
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
                Brokers <i className="ph ph-caret-down"></i>
              </button>
              <div className="broker-review-mega-menu dropdown-list">
                <div className="row g-4">
                  {brokerGroups.map((group) => (
                    <div key={group.heading} className="col-12 col-xl-3">
                      <h5 className="mb-3 mb-lg-4 fw-semibold">{group.heading}</h5>
                      <ul>
                        {group.items.map((item) => (
                          <li key={item.slug} onClick={() => setMobileMenu(false)}>
                            <Link className="menu-link blue" href={`/broker-review/${item.slug}`}>
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="d-flex flex-wrap gap-3 pt-3">
                  <Link className="d-flex align-items-center fw-semibold text-primary gap-2" href="/brokers" onClick={() => setMobileMenu(false)}>
                    All Broker Reviews <i className="ph ph-arrow-right"></i>
                  </Link>
                  <Link className="d-flex align-items-center fw-semibold text-primary gap-2" href="/compare-brokers" onClick={() => setMobileMenu(false)}>
                    Compare Brokers <i className="ph ph-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </li>
            <li className="dropdown-item">
              <button>
                Tools <i className="ph ph-caret-down"></i>
              </button>
              <ul className="dropdown-list">
                {toolLinks.map(({ href, label }) => (
                  <li key={href} onClick={() => setMobileMenu(false)}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
              </ul>
            </li>
            <li className="dropdown-item">
              <button>
                Education <i className="ph ph-caret-down"></i>
              </button>
              <ul className="dropdown-list">
                {educationLinks.map(({ href, label }) => (
                  <li key={href} onClick={() => setMobileMenu(false)}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <Link href="/about-us" className="dropdown-item d-inline-flex text-white fw-medium" onClick={() => setMobileMenu(false)}>
                About
              </Link>
            </li>
          </ul>
          <div onClick={() => setMobileMenu(false)} className="menu-overlay d-xl-none"></div>
          <form className="search" onSubmit={(e) => goSearch(e, query)}>
            <input placeholder="Search prop firms, brokers..." type="search" aria-label="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
            <button className="search-btn" aria-label="Search" type="submit">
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
              <form className={`mobile-search-form ${mobileSearch ? "active" : ""}`} onSubmit={(e) => goSearch(e, mobileQuery)}>
                <input placeholder="Search" type="search" aria-label="Search" value={mobileQuery} onChange={(e) => setMobileQuery(e.target.value)} />
                <span>
                  <i className="ph ph-magnifying-glass-bold"></i>
                </span>
              </form>
            </div>
          </OutsideClickHandler>
          <div className="position-relative compare-link d-sm-flex d-none">
            <Link href="/compare-prop-firms" className="link cursor-pointer" aria-label="Compare prop firms">
              <i className="ph ph-arrows-left-right"></i>
            </Link>
          </div>
          <Link href="/find-my-match" className="btn cursor-pointer fw-semibold d-none d-lg-flex btn-secondary align-items-center gap-2">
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
