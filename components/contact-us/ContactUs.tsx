import React from "react";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import PageHero from "@/components/shared/PageHero";
import ContactForm from "@/components/shared/ContactForm";

const contacts = [
  { icon: "ph-phone-call", title: "Call Us", value: "(316) 555-0116", href: "tel:+13165550116" },
  { icon: "ph-envelope-open", title: "Email Us", value: "support@tradeedge.com", href: "mailto:support@tradeedge.com" },
  { icon: "ph-map-pin", title: "Visit Us", value: "123 Main Street, City, Country", href: "#" },
];

const ContactUs = () => {
  return (
    <>
      <Header />
      <main>
        <PageHero title="Contact Us" crumb="Contact Us" description="Questions about prop firms, brokers, reviews or our tools? Send us a message." />
        <section className="pt-120 pb-120">
          <div className="container">
            <div className="row g-4 mb-60">
              {contacts.map(({ icon, title, value, href }) => (
                <div key={title} className="col-md-4">
                  <div className="contact-box box-lg d-flex align-items-center gap-3 h-100">
                    <span className="icon f-center text-n700 fs-3">
                      <i className={`ph ${icon}`}></i>
                    </span>
                    <div>
                      <h5 className="fw-semibold mb-2">{title}</h5>
                      <a href={href} className="m-text">
                        {value}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="row g-4">
              <div className="col-lg-7">
                <div className="box-lg">
                  <h3 className="fw-semibold mb-4">Send Us a Message</h3>
                  <ContactForm />
                </div>
              </div>
              <div className="col-lg-5">
                <div className="box-lg h-100">
                  <h3 className="fw-semibold mb-4">Office Hours</h3>
                  <ul className="d-flex flex-column gap-3 mb-4">
                    <li className="d-flex justify-content-between">
                      <p className="m-text mb-0">Monday - Friday</p>
                      <p className="m-text fw-medium mb-0">9:00 - 18:00</p>
                    </li>
                    <li className="d-flex justify-content-between">
                      <p className="m-text mb-0">Saturday</p>
                      <p className="m-text fw-medium mb-0">10:00 - 14:00</p>
                    </li>
                    <li className="d-flex justify-content-between">
                      <p className="m-text mb-0">Sunday</p>
                      <p className="m-text fw-medium mb-0">Closed</p>
                    </li>
                  </ul>
                  <p className="m-text mb-0">We answer most emails within one business day. For questions about a firm or broker, include the name and the country where you live so we can help faster.</p>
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

export default ContactUs;
