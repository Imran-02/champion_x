import React from 'react';
import { FiDownload, FiSave } from 'react-icons/fi';

const ResultsSection = ({ setActiveSection }) => {
  return (
    <div className="model-section">
      <h3 className="section-title">Results & Analysis</h3>
      
      <div className="results-container">
        {/* Performance Metrics Card */}
        <div className="metrics-card">
          <h4>Model Performance</h4>
          <div className="metrics-grid">
            <div className="metric">
              <span className="metric-value">0.92</span>
              <span className="metric-label">Accuracy</span>
            </div>
            <div className="metric">
              <span className="metric-value">0.89</span>
              <span className="metric-label">Precision</span>
            </div>
            <div className="metric">
              <span className="metric-value">0.91</span>
              <span className="metric-label">Recall</span>
            </div>
            <div className="metric">
              <span className="metric-value">0.90</span>
              <span className="metric-label">F1 Score</span>
            </div>
          </div>
        </div>
        
        {/* Visualization Card */}
        <div className="visualization-card">
          <h4>Confusion Matrix</h4>
          <div className="confusion-matrix">
            <div className="matrix-grid">
              <div className="matrix-header"></div>
              <div className="matrix-header">Predicted Negative</div>
              <div className="matrix-header">Predicted Positive</div>
              
              <div className="matrix-header">Actual Negative</div>
              <div className="matrix-cell true-negative">850</div>
              <div className="matrix-cell false-positive">32</div>
              
              <div className="matrix-header">Actual Positive</div>
              <div className="matrix-cell false-negative">28</div>
              <div className="matrix-cell true-positive">890</div>
            </div>
          </div>
        </div>
        
        {/* Feature Importance Card */}
        <div className="feature-importance-card">
          <h4>Feature Importance</h4>
          <div className="feature-bars">
            <div className="feature">
              <span className="feature-name">Purchase Frequency</span>
              <div className="feature-bar-container">
                <div className="feature-bar" style={{ width: '78%' }}></div>
                <span className="feature-value">0.78</span>
              </div>
            </div>
            <div className="feature">
              <span className="feature-name">Average Spend</span>
              <div className="feature-bar-container">
                <div className="feature-bar" style={{ width: '65%' }}></div>
                <span className="feature-value">0.65</span>
              </div>
            </div>
            <div className="feature">
              <span className="feature-name">Last Purchase</span>
              <div className="feature-bar-container">
                <div className="feature-bar" style={{ width: '42%' }}></div>
                <span className="feature-value">0.42</span>
              </div>
            </div>
            <div className="feature">
              <span className="feature-name">Location Score</span>
              <div className="feature-bar-container">
                <div className="feature-bar" style={{ width: '35%' }}></div>
                <span className="feature-value">0.35</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Action Buttons */}
      <div className="section-actions">
        <button 
          className="outline-btn" 
          onClick={() => setActiveSection(2)}
        >
          Back to Configuration
        </button>
        <button className="primary-btn">
          <FiDownload className="icon" />
          Download Report
        </button>
        <button className="secondary-btn">
          <FiSave className="icon" />
          Save Model
        </button>
      </div>
    </div>
  );
};

export default ResultsSection;