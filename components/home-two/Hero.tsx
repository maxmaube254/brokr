"use client";
import Link from "next/link";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const slides = ["/images/home-two-hero-1.png", "/images/home-two-hero-2.png", "/images/home-two-hero-3.png", "/images/home-two-hero-4.png"];

const Hero = () => {
  const router = useRouter();
  const [type, setType] = useState("prop-firm");
  const [query, setQuery] = useState("");

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const q = query.trim();
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    params.set("type", type);
    router.push(`/search/?${params.toString()}`);
  };

  return (
    <section className="hero-two">
      <Swiper loop autoplay={{ delay: 5000 }} speed={2500} slidesPerView={1} effect="fade" pagination={{ el: ".banner-two-pagination", clickable: true }} modules={[Autoplay, Pagination, EffectFade]} className="swiper home-two-hero-swiper">
        {slides.map((src) => (
          <SwiperSlide key={src} className="swiper-slide" style={{ backgroundImage: `url(${src})` }}></SwiperSlide>
        ))}
      </Swiper>
      <div className="banner-two-pagination"></div>
      <div className="content">
        <div className="container">
          <div className="row">
            <div data-aos="zoom-in" className="col-md-10 col-lg-8 col-xl-6 hero-content">
              <h2 className="text-white fw-semibold mb-3 display-3 mb-lg-4 pt-120">Find Your Edge in Prop Trading and Markets</h2>
              <p className="text-white mb-40">TradeEdge compares prop firms, brokers, trading tools and free education. Pick the right path in minutes, not weeks.</p>
              <form className="mb-4" onSubmit={submit}>
                <div className="d-flex flex-column flex-sm-row align-items-sm-center w-100">
                  <div className="pe-2 pe-md-4 d-block br-right-white transparent">
                    <select name="type" id="type" className="select" value={type} onChange={(e) => setType(e.target.value)} aria-label="Search type">
                      <option value="prop-firm">Prop Firm</option>
                      <option value="broker">Broker</option>
                      <option value="education">Education</option>
                    </select>
                  </div>
                  <div className="d-block ps-2 ps-md-4">
                    <input type="text" placeholder="Search prop firms, brokers, guides" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search" />
                  </div>
                </div>
                <button type="submit" className="btn btn-secondary fw-semibold">
                  Search
                </button>
              </form>
              <div className="d-flex align-items-center gap-3 flex-wrap">
                <span className="text-secondary f-center fs-4 flex-shrink-0">
                  <i className="ph ph-info"></i>
                </span>
                <p className="l-text fw-medium text-white mb-0">Independent prop firm and broker reviews. Free tools for every trader.</p>
                <Link href="/compare-prop-firms" className="text-secondary fw-semibold l-text">
                  Compare prop firms <i className="ph ph-arrow-right"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
