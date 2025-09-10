import React from 'react';
import './Features.css';

const Features = () => {
  return (
    <div className="features-page">
      <div className="features-hero">
        <h1>Our Features</h1>
        <p>Explore the powerful features of our Crypto Marketplace</p>
      </div>

      <div className="features-cards">
        <div className="feature-card">
          <h2>Real-Time Prices</h2>
          <p>Get live crypto prices updated every second.</p>
        </div>
        <div className="feature-card">
          <h2>Market Analytics</h2>
          <p>Detailed charts and analytics for smarter trading.</p>
        </div>
        <div className="feature-card">
          <h2>Portfolio Tracker</h2>
          <p>Track your investments and portfolio performance.</p>
        </div>
        <div className="feature-card">
          <h2>Secure Transactions</h2>
          <p>Safe and secure crypto transactions with zero hassle.</p>
        </div>
        <div className="feature-card">
          <h2>Price Alerts</h2>
          <p>Receive notifications when your favorite coins hit target prices.</p>
        </div>
        <div className="feature-card">
          <h2>Multi-Currency Support</h2>
          <p>View prices and trade in USD, EUR, INR, and more.</p>
        </div>
        <div className="feature-card">
          <h2>News Updates</h2>
          <p>Stay updated with the latest cryptocurrency news.</p>
        </div>
        <div className="feature-card">
          <h2>Custom Watchlists</h2>
          <p>Create personalized watchlists to monitor your favorite coins.</p>
        </div>
      </div>
    </div>
  );
};

export default Features;
