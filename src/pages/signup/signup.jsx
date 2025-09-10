import React from 'react';
import './signUp.css';

const SignUp = () => {
  return (
    <div className="signup-page">
      <h1>Create an Account</h1>
      <form>
        <input type="text" placeholder="Username" required />
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
};

export default SignUp;
