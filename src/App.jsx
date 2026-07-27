import React, { useState, useEffect } from 'react';
import './App.css';

const QUOTES = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { text: "Success is not final, failure is not fatal: It is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
  { text: "Happiness depends upon ourselves.", author: "Aristotle" }
];

export default function App() {
  const [currentQuote, setCurrentQuote] = useState({ text: '', author: '' });
  const [copied, setCopied] = useState(false);

  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * QUOTES.length);
    setCurrentQuote(QUOTES[randomIndex]);
    setCopied(false);
  };

  useEffect(() => {
    getRandomQuote();
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(`"${currentQuote.text}" — ${currentQuote.author}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      `"${currentQuote.text}" — ${currentQuote.author}`
    )}`;
    window.open(tweetUrl, '_blank');
  };

  return (
    <div className="quote-app-container">
      <div className="quote-card">
        <div className="icon-wrapper" style={{ fontSize: '2.5rem' }}>
          💬
        </div>

        <p className="quote-text">"{currentQuote.text}"</p>
        <p className="author-text">— {currentQuote.author}</p>

        <div className="button-group">
          <button 
            className="icon-btn" 
            onClick={handleCopy} 
            title="Copy to clipboard"
          >
            {copied ? "✓ Copied" : "📋 Copy"}
          </button>
          
          <button 
            className="icon-btn" 
            onClick={handleShare} 
            title="Share on Twitter"
          >
            𝕏 Share
          </button>

          <button className="main-btn" onClick={getRandomQuote}>
            🔄 New Quote
          </button>
        </div>
      </div>
    </div>
  );
}