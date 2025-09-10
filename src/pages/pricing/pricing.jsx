import React from 'react';
import './Pricing.css';

const Pricing = () => {
  return (
    <div className="pricing-page">
      <div className="pricing-hero">
        <h1>Pricing Plans</h1>
        <p>Choose the plan that best fits your crypto trading needs</p>
      </div>

      <div className="pricing-cards">
        <div className="pricing-card">
          <h2>Basic</h2>
          <p className="price">$0 / month</p>
          <ul>
            <li>Track up to 5 coins</li>
            <li>Basic analytics</li>
            <li>Email support</li>
          </ul>
          <button>Select Plan</button>
        </div>

        <div className="pricing-card">
          <h2>Pro</h2>
          <p className="price">$29 / month</p>
          <ul>
            <li>Track up to 50 coins</li>
            <li>Advanced analytics & charts</li>
            <li>Priority support</li>
          </ul>
          <button>Select Plan</button>
        </div>

        <div className="pricing-card">
          <h2>Premium</h2>
          <p className="price">$99 / month</p>
          <ul>
            <li>Unlimited coin tracking</li>
            <li>Real-time alerts & insights</li>
            <li>Dedicated account manager</li>
          </ul>
          <button>Select Plan</button>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
