import { Link } from 'react-router-dom';
import './Home.css';


export default function Home() {
  return (
    <div className="home-container">
      <header className="hero-section">
        <div className="hero-content">
          <h1>Model<span>AI</span></h1>
          <p className="hero-tagline">
            Powerful machine learning made simple for your business
          </p>
          <div className="cta-buttons">
            <Link to="/dashboard" className="primary-btn">
              Get Started
            </Link>
            <Link to="/features" className="outline-btn">
              Learn More
            </Link>
          </div>
        </div>
        <div className="hero-image">
          {/* Placeholder for illustration */}
          <div className="ai-illustration"></div>
        </div>
      </header>

      <section className="features-section">
        <h2>Why Choose ModelAI?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Fast Deployment</h3>
            <p>Go from data to insights in minutes with our streamlined workflow</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🧠</div>
            <h3>Advanced Algorithms</h3>
            <p>State-of-the-art machine learning models at your fingertips</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Visual Analytics</h3>
            <p>Intuitive visualizations to understand your model performance</p>
          </div>
        </div>
      </section>

      <section className="demo-section">
        <h2>See It In Action</h2>
        <div className="demo-video">
          {/* Placeholder for video */}
          <div className="video-placeholder"></div>
        </div>
      </section>

      <footer className="home-footer">
        <p>© {new Date().getFullYear()} ModelAI. All rights reserved.</p>
      </footer>
    </div>
  );
}