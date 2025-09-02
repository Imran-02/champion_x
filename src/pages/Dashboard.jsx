import Sidebar from "../components/layout/Sidebar";
import TopBar from "../components/layout/TopBar";



export default function Dashboard() {
  return (
    <>
      <Sidebar activeTab="dashboard" />
      <main className="main-content">
        <TopBar title="Dashboard" />
        <div className="content-wrapper">
          <div className="dashboard-container">
            <h3>Welcome to ModelAI</h3>
            <div className="stats-grid">
              <div className="stat-card">
                <h4>Recent Models</h4>
                <p className="stat-value">12</p>
                <p className="stat-label">Last 30 days</p>
              </div>
              <div className="stat-card">
                <h4>Active Projects</h4>
                <p className="stat-value">5</p>
                <p className="stat-label">Currently running</p>
              </div>
              <div className="stat-card">
                <h4>Average Accuracy</h4>
                <p className="stat-value">89%</p>
                <p className="stat-label">Across all models</p>
              </div>
            </div>
            
            <div className="recent-activity">
              <h4>Recent Activity</h4>
              <ul className="activity-list">
                <li>
                  <span className="activity-time">10:30 AM</span>
                  <span className="activity-text">New model "Customer Segmentation" created</span>
                </li>
                <li>
                  <span className="activity-time">Yesterday</span>
                  <span className="activity-text">Model "Sales Forecast" completed training</span>
                </li>
                <li>
                  <span className="activity-time">2 days ago</span>
                  <span className="activity-text">Dataset "Q3 Sales" uploaded</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}