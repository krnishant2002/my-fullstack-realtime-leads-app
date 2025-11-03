import React from "react";
import "../styles/HeroSection.css";

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <h1 className="hero-title">
          Grow Your Business with <span>Real-Time Leads</span>
        </h1>
        <p className="hero-subtitle">
          We help you connect with potential clients instantly. Boost your
          conversions and scale effortlessly.
        </p>
        <button
          className="hero-btn"
          onClick={() =>
            document
              .getElementById("lead-form")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          Get Started 🚀
        </button>
      </div>

      <div className="hero-image">
        <img
          src="/images/hero-banner.jpg"
          alt="Company Team Working"
          loading="lazy"
        />
      </div>
    </section>
  );
}
