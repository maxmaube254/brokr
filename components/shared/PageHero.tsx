import React from "react";
import Link from "next/link";

type PageHeroProps = {
  title: string;
  crumb?: string;
  description?: string;
  extended?: boolean;
};

const PageHero = ({ title, crumb, description, extended = false }: PageHeroProps) => {
  return (
    <section className={`hero-breadcrumb ${extended ? "extended" : ""}`}>
      <div className="container">
        <div className="row">
          <div className="col position-relative z-2">
            <h2 className="display-4 fw-semibold text-white mb-3 mb-lg-4">{title}</h2>
            {description && <p className="text-white l-text mb-3 mb-lg-4">{description}</p>}
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb text-white">
                <li className="breadcrumb-item">
                  <Link href="/" className="l-text">
                    Home
                  </Link>
                </li>
                <li className="breadcrumb-item active l-text" aria-current="page">
                  {crumb ?? title}
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PageHero;
