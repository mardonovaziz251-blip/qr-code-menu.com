"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  return (
    <div className="home-container">
      <header className="home-header">
        <div className="home-nav">
          <h1 className="home-logo">Culinary Delight</h1>
          <div className="home-links">
            {isLoggedIn ? (
              <>
                <Link href="/menu" className="nav-link">
                  View Menu
                </Link>
                <button
                  className="logout-btn"
                  onClick={() => {
                    localStorage.removeItem("token");
                    localStorage.removeItem("user");
                    setIsLoggedIn(false);
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="nav-link">
                  Log In
                </Link>
                <Link href="/register" className="nav-link nav-link-primary">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="home-main">
        <section className="home-hero">
          <div className="hero-content">
            <h2 className="hero-title">Exceptional Dining Experience</h2>
            <p className="hero-description">
              Scan the QR code at your table to browse our curated menu, check ingredients, and place your order seamlessly from your phone.
            </p>

            {!isLoggedIn && (
              <div className="hero-cta">
                <Link href="/register" className="cta-button">
                  Start Ordering
                </Link>
                <p className="cta-subtext">
                  Already have an account? <Link href="/login">Log in</Link>
                </p>
              </div>
            )}

            {isLoggedIn && (
              <div className="hero-cta">
                <Link href="/menu" className="cta-button">
                  View Menu
                </Link>
              </div>
            )}
          </div>
        </section>

        <section className="features">
          <h3 className="features-title">How It Works</h3>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-number">1</div>
              <h4 className="feature-title">Scan QR Code</h4>
              <p className="feature-description">
                Use your phone to scan the QR code placed at your table
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-number">2</div>
              <h4 className="feature-title">Create Account</h4>
              <p className="feature-description">
                Register with your name, email, and phone number
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-number">3</div>
              <h4 className="feature-title">Browse Menu</h4>
              <p className="feature-description">
                View dishes, check ingredients, and read descriptions
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-number">4</div>
              <h4 className="feature-title">Place Order</h4>
              <p className="feature-description">
                Add items to cart and submit your order with table number
              </p>
            </div>
          </div>
        </section>

        <section className="features-highlight">
          <div className="highlight-item">
            <h4>Check Ingredients</h4>
            <p>Click on any dish to see all ingredients - perfect for avoiding allergens</p>
          </div>
          <div className="highlight-item">
            <h4>Dietary Information</h4>
            <p>View dietary labels like vegan, spicy, and halal for each item</p>
          </div>
          <div className="highlight-item">
            <h4>Real-time Ordering</h4>
            <p>Submit orders directly to the kitchen from your table</p>
          </div>
        </section>
      </main>

      <footer className="home-footer">
        <p>© 2025 Culinary Delight. All rights reserved.</p>
      </footer>
    </div>
  );
}
