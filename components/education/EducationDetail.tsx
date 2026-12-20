import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { EducationArticle } from "@/lib/types";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import PageHero from "@/components/shared/PageHero";

const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

const EducationDetail = ({ article, articles }: { article: EducationArticle; articles: EducationArticle[] }) => {
  const paragraphs = article.content.split(/\n\s*\n/).filter(Boolean);
  return (
    <>
      <Header />
      <main>
        <PageHero title={article.category} crumb={article.title} description={article.excerpt} />
        <section className="pt-120 pb-120">
          <div className="container">
            <div className="row g-5">
              <div className="col-lg-8">
                <article className="blog-card">
                  <div className="img-wrapper">
                    <Image src={article.image} width={900} height={520} alt="" className="img-fluid w-100" />
                    <span className="blog-tag m-text fw-medium text-n700">{article.category}</span>
                  </div>
                  <div className="content p-4">
                    <div className="d-flex flex-wrap gap-2 mb-3">
                      <span className="tag-pill level">{article.level}</span>
                      <span className="tag-pill">{article.readTime}</span>
                    </div>
                    <p className="s-text mb-2">
                      {formatDate(article.publishedAt)} • By <span className="fw-medium">{article.author}</span>
                    </p>
                    <h1 className="fw-semibold mb-4" style={{ fontSize: 32 }}>
                      {article.title}
                    </h1>
                    {paragraphs.map((text, i) => (
                      <p key={i} className="m-text mb-4">
                        {text}
                      </p>
                    ))}
                    <div className="quote mb-4">
                      <p className="l-text fw-medium mb-0">Rule of thumb: protect your account first. Profit comes after the risk is under control.</p>
                    </div>
                    <div className="d-flex flex-wrap gap-3">
                      <Link href="/prop-firms" className="btn btn-secondary fw-semibold">
                        Compare Prop Firms <i className="ph ph-arrow-right"></i>
                      </Link>
                      <Link href="/tools" className="btn btn-outline-primary fw-semibold">
                        Free Trading Tools
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
              <aside className="col-lg-4">
                <div className="box-lg mb-4">
                  <h5 className="fw-semibold bb-dashed">More Guides</h5>
                  <ul className="d-flex flex-column gap-3">
                    {articles
                      .filter((a) => a.slug !== article.slug)
                      .slice(0, 5)
                      .map((a) => (
                        <li key={a.slug}>
                          <Link href={`/education/${a.slug}`} className="m-text fw-medium">
                            {a.title}
                          </Link>
                        </li>
                      ))}
                  </ul>
                  <Link href="/education" className="text-primary fw-semibold l-text d-inline-flex align-items-center gap-2 mt-3">
                    All Guides <i className="ph ph-arrow-right"></i>
                  </Link>
                </div>
                <div className="box-lg mb-4">
                  <h5 className="fw-semibold bb-dashed">Free Tools</h5>
                  <ul className="d-flex flex-column gap-3 mb-3">
                    <li>
                      <Link href="/prop-firm-calculator" className="m-text fw-medium">
                        Prop Firm Calculator
                      </Link>
                    </li>
                    <li>
                      <Link href="/position-size-calculator" className="m-text fw-medium">
                        Position Size Calculator
                      </Link>
                    </li>
                    <li>
                      <Link href="/compare-prop-firms" className="m-text fw-medium">
                        Compare Prop Firms
                      </Link>
                    </li>
                    <li>
                      <Link href="/compare-brokers" className="m-text fw-medium">
                        Compare Brokers
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="box-lg">
                  <h5 className="fw-semibold bb-dashed">Need Help?</h5>
                  <p className="m-text mb-3">Our team can help you pick the right prop firm or broker for your goals.</p>
                  <Link href="/contact-us" className="btn btn-secondary fw-semibold">
                    Contact Us <i className="ph ph-arrow-right"></i>
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default EducationDetail;
