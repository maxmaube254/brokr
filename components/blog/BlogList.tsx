import React from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import PageHero from "@/components/shared/PageHero";
import type { BlogPost } from "@/lib/types";

const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

const BlogList = ({ posts }: { posts: BlogPost[] }) => {
  const categories = Array.from(new Set(posts.map((p) => p.category)));
  return (
    <>
      <Header />
      <main>
        <PageHero title="Blog" crumb="Blog" description="Broker guides, market basics and investing tips from the BrokR team." />
        <section className="pt-120 pb-120">
          <div className="container">
            <div className="row g-4">
              <div className="col-lg-8">
                <div className="row g-4">
                  {posts.map(({ slug, title, category, publishedAt, excerpt, image }) => (
                    <div key={slug} className="col-md-6">
                      <article className="blog-card h-100">
                        <div className="img-wrapper">
                          <Image src={image} width={600} height={360} alt="" className="img-fluid w-100" />
                          <span className="blog-tag m-text fw-medium text-n700">{category}</span>
                        </div>
                        <div className="content">
                          <p className="s-text mb-2">{formatDate(publishedAt)}</p>
                          <h4 className="fw-semibold mb-3">
                            <Link href={`/blog/${slug}`}>{title}</Link>
                          </h4>
                          <p className="m-text mb-3">{excerpt}</p>
                          <Link href={`/blog/${slug}`} className="text-primary fw-semibold l-text">
                            Read More <i className="ph ph-arrow-right"></i>
                          </Link>
                        </div>
                      </article>
                    </div>
                  ))}
                </div>
              </div>
              <aside className="col-lg-4">
                <form className="blog-search mb-4">
                  <input type="search" placeholder="Search articles..." aria-label="Search articles" />
                  <button type="button" aria-label="Search">
                    <i className="ph ph-magnifying-glass fs-5"></i>
                  </button>
                </form>
                <div className="box-lg mb-4">
                  <h5 className="fw-semibold bb-dashed">Categories</h5>
                  <ul className="d-flex flex-column gap-3">
                    {categories.map((c) => (
                      <li key={c} className="d-flex justify-content-between">
                        <Link href="/blog" className="m-text">
                          {c}
                        </Link>
                        <span className="s-text">{posts.filter((p) => p.category === c).length}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="box-lg">
                  <h5 className="fw-semibold bb-dashed">Recent Posts</h5>
                  <ul className="d-flex flex-column gap-3">
                    {posts.slice(0, 5).map(({ slug, title }) => (
                      <li key={slug}>
                        <Link href={`/blog/${slug}`} className="m-text fw-medium">
                          {title}
                        </Link>
                      </li>
                    ))}
                  </ul>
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

export default BlogList;
