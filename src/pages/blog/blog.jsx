import React from 'react';
import './Blog.css';

const Blog = () => {
  const blogPosts = [
    {
      title: "Understanding Bitcoin",
      date: "Sep 1, 2025",
      summary: "A beginner's guide to understanding Bitcoin and its impact on the market."
    },
    {
      title: "Top 5 Altcoins to Watch",
      date: "Sep 3, 2025",
      summary: "Explore the top 5 altcoins that could outperform in the next quarter."
    },
    {
      title: "Crypto Security Tips",
      date: "Sep 5, 2025",
      summary: "Learn how to keep your crypto assets safe and secure."
    },
    {
      title: "DeFi Explained",
      date: "Sep 7, 2025",
      summary: "A complete guide to Decentralized Finance (DeFi) and how it works."
    }
  ];

  return (
    <div className="blog-page">
      <div className="blog-hero">
        <h1>Our Blog</h1>
        <p>Stay updated with the latest news and insights in cryptocurrency</p>
      </div>

      <div className="blog-cards">
        {blogPosts.map((post, index) => (
          <div className="blog-card" key={index}>
            <h2>{post.title}</h2>
            <p className="date">{post.date}</p>
            <p className="summary">{post.summary}</p>
            <button>Read More</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
