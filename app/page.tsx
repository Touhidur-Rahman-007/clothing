"use client";

import { useEffect, useState } from "react";
import "../styles/globals.css";

// Structured Data for SEO
const structuredData = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: "Maison Fashion",
  description: "Luxury clothing and timeless style",
  url: "https://yourfashionbrand.com",
  logo: "https://yourfashionbrand.com/logo.png",
  priceRange: "$$$",
  image: "https://yourfashionbrand.com/store-image.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "456 Rue de Rivoli",
    addressLocality: "Paris",
    addressRegion: "Île-de-France",
    postalCode: "75001",
    addressCountry: "FR",
  },
  sameAs: [
    "https://instagram.com/yourfashionbrand",
    "https://pinterest.com/yourfashionbrand",
    "https://facebook.com/yourfashionbrand",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Fashion Collections",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Women's Collection" } },
      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Men's Collection" } },
      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Accessories" } },
    ],
  },
};

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="main-container">
        <div className="deco-circle deco-1" aria-hidden="true" />
        <div className="deco-circle deco-2" aria-hidden="true" />
        <div className="deco-circle deco-3" aria-hidden="true" />

        <header role="banner">
          <a href="/" className="logo" aria-label="Home">
            Maison
          </a>
          <nav role="navigation" aria-label="Main navigation">
            <a href="#collections">Collections</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <main>
          <section className="hero" aria-labelledby="hero-title">
            <div className="hero-content">
              <span className="hero-eyebrow">Spring/Summer 2025</span>
              <h1 id="hero-title" className="hero-title">
                Where Style
                <br />
                Meets <em>Soul</em>
              </h1>
              <div className="hero-line" aria-hidden="true" />
              <p className="hero-description">
                Timeless elegance crafted with intention. Each piece tells a
                story of artisanal excellence and conscious luxury.
              </p>
              <div className="hero-cta">
                <button className="btn-elegant" type="button">
                  Explore Collection
                </button>
                <button className="btn-outline" type="button">
                  Our Story
                </button>
              </div>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <div className="hero-image-placeholder">
                <img src="/hero-image.svg" alt="" />
              </div>
            </div>
          </section>

          <section
            className="featured"
            id="collections"
            aria-labelledby="featured-title"
          >
            <div className="featured-header">
              <div>
                <span className="section-label">Featured</span>
                <h2 id="featured-title" className="section-title">
                  New Arrivals
                </h2>
              </div>
            </div>
            <div className="featured-grid">
              <article className="featured-item">
                <div className="featured-image">
                  <img src="/product-1.svg" alt="Silk Trench Coat" />
                </div>
                <span className="featured-category">Outerwear</span>
                <h3 className="featured-name">Silk Trench Coat</h3>
              </article>
              <article className="featured-item">
                <div className="featured-image">
                  <img src="/product-2.svg" alt="Midi Wrap Dress" />
                </div>
                <span className="featured-category">Dresses</span>
                <h3 className="featured-name">Midi Wrap Dress</h3>
              </article>
              <article className="featured-item">
                <div className="featured-image">
                  <img src="/product-3.svg" alt="Leather Tote" />
                </div>
                <span className="featured-category">Accessories</span>
            <div className="about-container">
              <div className="about-visual">
                <div className="about-image-main" aria-hidden="true">
                  <img src="/about-image.svg" alt="" />
                </div>
                <div className="about-image-accent" aria-hidden="true" />
              </div>
          <section className="about" id="about" aria-labelledby="about-title">
            <div className="about-container">
              <div className="about-visual">
                <div className="about-image-main" aria-hidden="true" />
                <div className="about-image-accent" aria-hidden="true" />
              </div>
              <div className="about-content">
                <span className="section-label">Our Philosophy</span>
                <h2 id="about-title" className="section-title">
                  Crafted with Care
                </h2>
                <p className="about-text">
                  Founded in the heart of Paris, Maison represents a new era of
                  conscious luxury. We believe that true elegance lies in the
                  details—from the ethically sourced fabrics to the hands of the
                  artisans who bring each design to life.
                </p>
                <div className="about-features">
                  <div className="about-feature">
                    <div className="feature-number">15</div>
                    <div className="feature-label">Years of Excellence</div>
                  </div>
                  <div className="about-feature">
                    <div className="feature-number">40+</div>
                    <div className="feature-label">Global Boutiques</div>
                  </div>
                  <div className="about-feature">
                    <div className="feature-number">100%</div>
                    <div className="feature-label">Sustainable</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="values" aria-labelledby="values-title">
            <div className="values-header">
              <span className="section-label">What We Stand For</span>
              <h2 id="values-title" className="section-title">
                Our Values
              </h2>
            </div>
            <div className="values-grid">
              <article className="value-card">
                <div className="value-icon">
                  <svg viewBox="0 0 60 60">
                    <path d="M30 5 L55 20 L55 45 L30 55 L5 45 L5 20 Z" />
                    <path d="M30 5 L30 55" />
                    <path d="M5 20 L55 20" />
                  </svg>
                </div>
                <h3 className="value-title">Sustainability</h3>
                <p className="value-description">
                  Every collection is designed with the planet in mind, using
                  organic materials and zero-waste practices.
                </p>
              </article>
              <article className="value-card">
                <div className="value-icon">
                  <svg viewBox="0 0 60 60">
                    <circle cx="30" cy="30" r="20" />
                    <path d="M20 30 L27 37 L40 23" />
                  </svg>
                </div>
                <h3 className="value-title">Quality</h3>
                <p className="value-description">
                  Meticulous attention to detail and premium materials ensure
                  pieces that last for generations.
                </p>
              </article>
              <article className="value-card">
                <div className="value-icon">
                  <svg viewBox="0 0 60 60">
                    <path d="M30 10 C15 10 10 25 10 30 C10 40 20 50 30 55 C40 50 50 40 50 30 C50 25 45 10 30 10" />
                  </svg>
                </div>
                <h3 className="value-title">Artistry</h3>
                <p className="value-description">
                  Celebrating the human touch, each piece is handcrafted by
                  skilled artisans using traditional techniques.
                </p>
              </article>
            </div>
          </section>

          <section
            className="contact"
            id="contact"
            aria-labelledby="contact-title"
          >
            <div className="contact-container">
              <span className="section-label">Get in Touch</span>
              <h2 id="contact-title" className="section-title">
                Visit Our Atelier
              </h2>
              <div className="contact-info-grid">
                <div className="contact-info-item">
                  <div className="contact-info-label">Flagship Store</div>
                  <div className="contact-info-value">456 Rue de Rivoli, Paris</div>
                </div>
                <div className="contact-info-item">
                  <div className="contact-info-label">Email</div>
                  <div className="contact-info-value">bonjour@maison.com</div>
                </div>
                <div className="contact-info-item">
                  <div className="contact-info-label">Phone</div>
                  <div className="contact-info-value">+33 1 42 60 00 00</div>
                </div>
              </div>
              <div className="social-links">
                <a
                  href="https://instagram.com/yourfashionbrand"
                  className="social-link"
                  aria-label="Instagram"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <svg viewBox="0 0 24 24">
                    <rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="currentColor" strokeWidth="1.5"/>
                    <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.5"/>
                    <circle cx="18" cy="6" r="1.5"/>
                  </svg>
                </a>
                <a
                  href="https://pinterest.com/yourfashionbrand"
                  className="social-link"
                  aria-label="Pinterest"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M12 7 C9 7 7 9 7 12 C7 14 8 15 9 15 C9.5 15 10 14.5 10 14 C10 13.5 9.5 13 9.5 12 C9.5 10 10.5 8.5 12 8.5 C13.5 8.5 14.5 9.5 14.5 11 C14.5 13 13.5 15 12 15 C11 15 10.5 14 11 13 L12 9" fill="none" stroke="currentColor" strokeWidth="1.5"/>
                  </svg>
                </a>
                <a
                  href="https://facebook.com/yourfashionbrand"
                  className="social-link"
                  aria-label="Facebook"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <svg viewBox="0 0 24 24">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
              </div>
            </div>
          </section>
        </main>

        <footer role="contentinfo">
          <div className="footer-content">
            <div className="footer-logo">Maison</div>
            <div className="footer-text">
              © 2025 Maison Fashion. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
