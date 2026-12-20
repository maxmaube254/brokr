"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { EducationArticle } from "@/lib/types";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import PageHero from "@/components/shared/PageHero";

const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

const EducationHub = ({ articles }: { articles: EducationArticle[] }) => {
  const categories = ["All", ...Array.from(new Set(articles.map((a) => a.category)))];
  const levels = ["All levels", "Beginner", "Intermediate", "Advanced"];
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All levels");
  const [query, setQuery] = useState("");

  const filtered = articles
    .filter((a) => (category === "All" ? true : a.category === category))
    .filter((a) => (level === "All levels" ? true : a.level === level))
    .filter((a) => a.title.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <>
      <Header />
      <main>
        <PageHero title="Trading Education" crumb="Education" description="Free, practical guides on prop trading, brokers, risk management, charts and trading psychology. Written for real traders, not for textbooks." />
        <section className="pt-120 pb-120">
          <div className="container">
            <div className="row g-4 mb-60 align-items-end">
              <div className="col-lg-7">
                <div className="d-flex flex-wrap gap-2">
                  {categories.map((item) => (
                    <button key={item} type="button" className={`btn btn-sm fw-semibold ${category === item ? "btn-secondary" : "btn-outline-secondary"}`} onClick={() => setCategory(item)}>
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div className="col-lg-5">
                <div className="row g-3">
                  <div className="col-sm-6">
                    <select className="form-select" value={level} onChange={(e) => setLevel(e.target.value)} aria-label="Filter by level">
                      {levels.map((l) => (
                        <option key={l} value={l}>
                          {l}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-sm-6">
                    <div className="search-bar position-relative">
                      <input type="search" placeholder="Search guides..." value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search guides" className="w-100" style={{ paddingRight: 44 }} />
                      <i className="ph ph-magnifying-glass fs-5 position-absolute" style={{ right: 16, top: 14 }}></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="box-lg text-center">
                <h4 className="fw-semibold mb-2">No guides match your filter</h4>
                <p className="m-text mb-0">Try another category or clear the search.</p>
              </div>
            ) : (
              <div className="row g-4">
                {filtered.map(({ slug, title, category: cat, level: lvl, excerpt, image, publishedAt, readTime }) => (
                  <div key={slug} className="col-md-6 col-xl-4">
                    <article className="blog-card h-100">
                      <div className="img-wrapper">
                        <Image src={image} width={600} height={360} alt="" className="img-fluid w-100" />
                        <span className="blog-tag m-text fw-medium text-n700">{cat}</span>
                      </div>
                      <div className="content">
                        <div className="d-flex flex-wrap gap-2 mb-3">
                          <span className="tag-pill level">{lvl}</span>
                          <span className="tag-pill">{readTime}</span>
                        </div>
                        <p className="s-text mb-2">{formatDate(publishedAt)}</p>
                        <h4 className="fw-semibold mb-3">
                          <Link href={`/education/${slug}`}>{title}</Link>
                        </h4>
                        <p className="m-text mb-3">{excerpt}</p>
                        <Link href={`/education/${slug}`} className="text-primary fw-semibold l-text">
                          Read Guide <i className="ph ph-arrow-right"></i>
                        </Link>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            )}

            <div className="box-lg mt-60">
              <div className="row g-4 align-items-center">
                <div className="col-lg-8">
                  <h3 className="fw-semibold mb-2">Ready to put your knowledge to work?</h3>
                  <p className="m-text mb-0">Compare prop firms and brokers, or run the numbers with our free calculators.</p>
                </div>
                <div className="col-lg-4 d-flex flex-wrap gap-3 justify-content-lg-end">
                  <Link href="/prop-firms" className="btn btn-secondary fw-semibold">
                    Prop Firms <i className="ph ph-arrow-right"></i>
                  </Link>
                  <Link href="/tools" className="btn btn-outline-primary fw-semibold">
                    Free Tools
                  </Link>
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

export default EducationHub;
