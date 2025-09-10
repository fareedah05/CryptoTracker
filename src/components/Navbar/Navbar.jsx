import React, { useContext } from 'react';
import './Navbar.css';

import logo from '../../assets/icon-logo-financial-management-business-600nw-713387896 (1).webp';
import arrow from '../../assets/arrow-logo_chevrons_black-txt_white-bg.png';
import { CoinContext } from '../../context/CoinContext';
import {Link} from 'react-router-dom'

const Navbar = () => {
  const { setCurrency } = useContext(CoinContext);

  const currencyHandler = (event) => {
    switch (event.target.value) {
      case "usd":
        setCurrency({ name: "usd", symbol: "$" });
        break;
      case "eur":
        setCurrency({ name: "eur", symbol: "€" }); // corrected euro symbol
        break;
      case "inr":
        setCurrency({ name: "inr", symbol: "₹" });
        break;
      default:
        setCurrency({ name: "inr", symbol: "₹" });
    }
  }

  return (
    <div className='navbar'>
    <Link to='/' className="logo-container">
    <img src={logo} alt="Logo" className='logo' />
    <span className="site-name">Crypto Place</span>
  </Link>
      <ul>
        <Link to={'/'}><li>Home</li></Link>
        <li><Link to="/features">Features</Link></li>
        <li><Link to="/pricing">Pricing</Link></li>
        <li><Link to="/blog">Blog</Link></li>
        


        
      </ul>
      <div className="nav-right">
        <select onChange={currencyHandler}>
          <option value="usd">USD</option>
          <option value="eur">EUR</option>
          <option value="inr">INR</option>
        </select>
        <button>
  <Link to="/signup" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '10px' }}>
    Sign Up <img src={arrow} alt=""/>
  </Link>
</button>
      </div>
    
    </div>
  );
}

export default Navbar;
