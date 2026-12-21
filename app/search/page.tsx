import React from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import PageHero from "@/components/shared/PageHero";
import { getArticles, getBrokers, getPropFirms } from "@/lib/data";

export const dynamic = "force-dynamic";

type SearchParams = { q?: string; type?: string };

export default async function SearchPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const sp = await searchParams;
  const q = String(sp.q ?? "").trim();
  const type = String(sp.type ?? "all").toLowerCase();
  const key = q.toLowerCase();
  const [brokers, firms, articles] = await Promise.all([getBrokers(), getPropFirms(), getArticles()]);

  const showFirms = type === "all" || type === "prop-firm";
  const showBrokers = type === "all" || type === "broker";
  const showArticles = type === "all" || type === "education";

  const firmResults = showFirms ? firms.filter((f) => !key || `${f.name} ${f.summary} ${f.markets}`.toLowerCase().includes(key)) : [];
  const brokerResults = showBrokers ? brokers.filter((b) => !key || `${b.title} ${b.summary} ${b.category}`.toLowerCase().includes(key)) : [];
  const articleResults = showArticles ? articles.filter((a) => !key || `${a.title} ${a.excerpt} ${a.category} ${a.level}`.toLowerCase().includes(key)) : [];
  const total = firmResults.length + brokerResults.length + articleResults.length;

  return (
    <>
      <Header />
      <main>
        <PageHero title={q ? `Search: ${q}` : "Search"} crumb="Search" description="Search prop firms, brokers and trading guides on TradeEdge." />
        <section className="pt-120 pb-120">
          <div className="container">
            <div className="box-lg mb-60">
              <form action="/search/" method="get" className="row g-3 align-items-end">
                <div className="col-md-8">
                  <label htmlFor="search-q" className="m-text fw-medium d-block mb-2">
                    Search term
                  </label>
                  <input id="search-q" name="q" type="search" className="form-control" placeholder="Prop firm, broker or guide..." defaultValue={q} />
                </div>
                <div className="col-md-2">
                  <label htmlFor="search-type" className="m-text fw-medium d-block mb-2">
                    Type
                  </label>
                  <select id="search-type" name="type" className="form-select" defaultValue={type}>
                    <option value="all">All</option>
                    <option value="prop-firm">Prop Firms</option>
                    <option value="broker">Brokers</option>
                    <option value="education">Education</option>
                  </select>
                </div>
                <div className="col-md-2">
                  <button type="submit" className="btn btn-secondary fw-semibold w-100">
                    Search
                  </button>
                </div>
              </form>
            </div>

            {!q && (
              <p className="m-text mb-60">
                Showing all reviewed prop firms, brokers and guides. Type a name above to filter the list.
              </p>
            )}

            {total === 0 && (
              <div className="box-lg text-center">
                <h4 className="fw-semibold mb-2">No results found</h4>
                <p className="m-text mb-0">Try a shorter word or check the spelling. You can also browse the prop firms, brokers or education pages.</p>
              </div>
            )}

            {firmResults.length > 0 && (
              <div className="mb-60">
                <h3 className="fw-semibold mb-4">Prop Firms ({firmResults.length})</h3>
                <div className="d-flex flex-column gap-3">
                  {firmResults.map(({ slug, image, name, rating, maxFunding, profitSplit, summary }) => (
                    <div key={slug} className="box-lg d-flex flex-wrap align-items-center justify-content-between gap-3">
                      <div className="d-flex align-items-center gap-3">
                        <Image src={image} width={48} height={48} alt="" />
                        <div>
                          <h5 className="fw-semibold mb-1">{name}</h5>
                          <p className="s-text mb-0">
                            Rating {rating}/5 • {maxFunding} • {profitSplit} split
                          </p>
                          <p className="s-text mb-0">{summary.split(". ")[0]}.</p>
                        </div>
                      </div>
                      <Link href={`/prop-firms/${slug}`} className="btn btn-secondary btn-sm fw-semibold">
                        Read Review <i className="ph ph-arrow-right"></i>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {brokerResults.length > 0 && (
              <div className="mb-60">
                <h3 className="fw-semibold mb-4">Brokers ({brokerResults.length})</h3>
                <div className="d-flex flex-column gap-3">
                  {brokerResults.map(({ slug, image, title, rating, category, feeLevel, summary }) => (
                    <div key={slug} className="box-lg d-flex flex-wrap align-items-center justify-content-between gap-3">
                      <div className="d-flex align-items-center gap-3">
                        <Image src={image} width={48} height={48} alt="" />
                        <div>
                          <h5 className="fw-semibold mb-1">{title}</h5>
                          <p className="s-text mb-0">
                            Rating {rating}/5 • {category} • {feeLevel}
                          </p>
                          <p className="s-text mb-0">{summary}</p>
                        </div>
                      </div>
                      <Link href={`/broker-review/${slug}`} className="btn btn-secondary btn-sm fw-semibold">
                        Read Review <i className="ph ph-arrow-right"></i>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {articleResults.length > 0 && (
              <div className="mb-60">
                <h3 className="fw-semibold mb-4">Trading Education ({articleResults.length})</h3>
                <div className="d-flex flex-column gap-3">
                  {articleResults.map(({ slug, title, category, level, readTime, excerpt }) => (
                    <div key={slug} className="box-lg d-flex flex-wrap align-items-center justify-content-between gap-3">
                      <div>
                        <div className="d-flex flex-wrap gap-2 mb-2">
                          <span className="tag-pill">{category}</span>
                          <span className="tag-pill level">{level}</span>
                        </div>
                        <h5 className="fw-semibold mb-1">{title}</h5>
                        <p className="s-text mb-0">
                          {readTime} • {excerpt}
                        </p>
                      </div>
                      <Link href={`/education/${slug}`} className="btn btn-secondary btn-sm fw-semibold">
                        Read Guide <i className="ph ph-arrow-right"></i>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
