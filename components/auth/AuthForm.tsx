import React from "react";
import Link from "next/link";
import Header from "@/components/home-two/Header";
import Footer from "@/components/home-two/Footer";
import PageHero from "@/components/shared/PageHero";

const AuthForm = ({ mode }: { mode: "sign-in" | "sign-up" }) => {
  const isSignUp = mode === "sign-up";
  return (
    <>
      <Header />
      <main>
        <PageHero title={isSignUp ? "Sign Up" : "Sign In"} crumb={isSignUp ? "Sign Up" : "Sign In"} />
        <section className="pt-120 pb-120">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-6 col-xl-5">
                <div className="box-lg">
                  <h3 className="fw-semibold mb-2">{isSignUp ? "Create Your Account" : "Welcome Back"}</h3>
                  <p className="m-text mb-4">{isSignUp ? "Join BrokR to save brokers, compare fees and get personalized alerts." : "Sign in to manage your saved brokers and alerts."}</p>
                  <form className="d-flex flex-column gap-3">
                    {isSignUp && <input type="text" className="white-input" placeholder="Full name" aria-label="Full name" />}
                    <input type="email" className="white-input" placeholder="Email address" aria-label="Email address" />
                    <input type="password" className="white-input" placeholder="Password" aria-label="Password" />
                    {isSignUp && <input type="password" className="white-input" placeholder="Confirm password" aria-label="Confirm password" />}
                    <button type="button" className="btn btn-secondary fw-semibold w-100">
                      {isSignUp ? "Sign Up" : "Sign In"} <i className="ph ph-arrow-right"></i>
                    </button>
                  </form>
                  <p className="m-text text-center mt-4 mb-0">
                    {isSignUp ? "Already have an account? " : "New to BrokR? "}
                    <Link href={isSignUp ? "/sign-in" : "/sign-up"} className="text-primary fw-semibold">
                      {isSignUp ? "Sign In" : "Sign Up"}
                    </Link>
                  </p>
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

export default AuthForm;
