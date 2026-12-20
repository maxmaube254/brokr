import React from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import PageHero from "@/components/shared/PageHero";
import BlogVideo from "@/components/shared/blogVideo";
import type { BlogPost } from "@/lib/types";

const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

const BlogDetail = ({ post, posts }: { post: BlogPost; posts: BlogPost[] }) => {
  const paragraphs = post.content.split(/\n\s*\n/).filter(Boolean);
  return (
    <>
      <Header />
      <main>
        <PageHero title="Blog Details" crumb={post.title} />
        <section className="pt-120 pb-120">
          <div className="container">
            <div className="row g-5">
              <div className="col-lg-8">
                <article className="blog-card">
                  <div className="img-wrapper">
                    <Image src={post.image} width={900} height={520} alt="" className="img-fluid w-100" />
                    <span className="blog-tag m-text fw-medium text-n700">{post.category}</span>
                  </div>
                  <div className="content p-4">
                    <p className="s-text mb-2">
                      {formatDate(post.publishedAt)} • By <span className="fw-medium">{post.author}</span>
                    </p>
                    <h2 className="fw-semibold mb-4">{post.title}</h2>
                    {paragraphs.map((text, i) => (
                      <p key={i} className="m-text mb-4">
                        {text}
                      </p>
                    ))}
                    <div className="my-4">
                      <BlogVideo />
                    </div>
                    <div className="quote mb-4">
                      <p className="l-text fw-medium mb-0">Tip: test the platform with a demo account before you deposit real money.</p>
                    </div>
                    <p className="m-text mb-0">Compare the top picks in our broker reviews and use the comparison tool to match your goals.</p>
                  </div>
                </article>
              </div>
              <aside className="col-lg-4">
                <form className="blog-search mb-4">
                  <input type="search" placeholder="Search articles..." aria-label="Search articles" />
                  <button type="button" aria-label="Search">
                    <i className="ph ph-magnifying-glass fs-5"></i>
                  </button>
                </form>
                <div className="box-lg mb-4">
                  <h5 className="fw-semibold bb-dashed">Recent Posts</h5>
                  <ul className="d-flex flex-column gap-3">
                    {posts.map((p) => (
                      <li key={p.slug}>
                        <Link href={`/blog/${p.slug}`} className="m-text fw-medium">
                          {p.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="box-lg">
                  <h5 className="fw-semibold bb-dashed">Need Help?</h5>
                  <p className="m-text mb-3">Our team can help you pick the right broker for your goals.</p>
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

export default BlogDetail;
