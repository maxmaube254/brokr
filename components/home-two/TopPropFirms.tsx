import Image from "next/image";
import React from "react";
import Link from "next/link";
import type { PropFirm } from "@/lib/types";
import OutboundButton from "@/components/shared/OutboundButton";

const TopPropFirms = ({ firms }: { firms: PropFirm[] }) => {
  return (
    <section className="high-rated-brokers pt-120 pb-120">
      <div className="container">
        <div data-aos="zoom-in" className="row mb-60">
          <div className="col-md-6">
            <h2 className="display-4 fw-semibold">Top Rated Prop Firms This Month</h2>
          </div>
          <div className="col-md-6 col-lg-5 offset-lg-1 col-xl-4 offset-xl-2">
            <p className="m-text mb-40">We compare funding, profit splits, challenge fees and loss rules so you can pick a firm that fits your style.</p>
            <Link href="/prop-firms" className="btn btn-secondary fw-semibold d-inline-flex align-items-center gap-2">
              See All Prop Firms <i className="ph ph-arrow-right"></i>
            </Link>
          </div>
        </div>

        <div className="row g-3 g-xxl-4">
          {firms.slice(0, 6).map(({ slug, image, rating, name, users, maxFunding, profitSplit, challengeFee, profitTarget, affiliateUrl }) => (
            <div key={slug} className="col-md-6 col-xxl-4">
              <div className="broker-box">
                <div className="inner">
                  <div className="d-flex align-items-center gap-3 bb-n40">
                    <div className="img f-center">
                      <Image width="52" height="52" src={image} alt="" />
                    </div>
                    <div>
                      <h4 className="fw-semibold mb-3">{name}</h4>
                      <div className="d-flex align-items-center justify-content-between">
                        <div className="d-flex align-items-center gap-1">
                          <span className="text-secondary d-flex align-items-center fs-4">
                            <i className="ph ph-star-fill"></i>
                          </span>
                          <p className="l-text fw-medium mb-0">
                            {rating}/<span className="fw-normal">5</span>
                          </p>
                        </div>
                        <div className="d-flex align-items-center gap-1">
                          <span className="text-primary d-flex align-items-center fs-4">
                            <i className="ph ph-users-three"></i>
                          </span>
                          <p className="l-text mb-0">{users} funded traders</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bb-n40">
                    <table className="w-100">
                      <tbody>
                        <tr>
                          <td className="w-75 py-1">
                            <p className="m-text fw-medium mb-0">Max Funding:</p>
                          </td>
                          <td className="w-25 py-1">
                            <p className="m-text fw-medium whitespace-nowrap mb-0">{maxFunding}</p>
                          </td>
                        </tr>
                        <tr>
                          <td className="w-75 py-1">
                            <p className="m-text fw-medium mb-0">Profit Split:</p>
                          </td>
                          <td className="w-25 py-1">
                            <p className="m-text fw-medium mb-0">{profitSplit}</p>
                          </td>
                        </tr>
                        <tr>
                          <td className="w-75 py-1">
                            <p className="m-text fw-medium mb-0">Challenge Fee:</p>
                          </td>
                          <td className="w-25 py-1">
                            <p className="m-text fw-medium whitespace-nowrap mb-0">{challengeFee}</p>
                          </td>
                        </tr>
                        <tr>
                          <td className="w-75 py-1">
                            <p className="m-text fw-medium mb-0">Profit Target:</p>
                          </td>
                          <td className="w-25 py-1">
                            <p className="m-text fw-medium whitespace-nowrap mb-0">{profitTarget}</p>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <OutboundButton href={affiliateUrl} className="btn btn-secondary fw-semibold f-center gap-2" ariaLabel={`Get funded with ${name}`}>
                    Get Funded <i className="ph ph-arrow-right"></i>
                  </OutboundButton>
                  <Link href={`/prop-firms/${slug}`} className="text-primary pt-3 fw-semibold f-center gap-2">
                    Details Review <i className="ph ph-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="s-text text-center mt-40 mb-0">Some buttons are affiliate links. They cost you nothing extra and help keep our reviews free.</p>
      </div>
    </section>
  );
};

export default TopPropFirms;
