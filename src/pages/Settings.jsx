import Sidebar from "../components/layout/Sidebar";
import TopBar from "../components/layout/TopBar";



export default function Settings() {
  return (
    <>
      <Sidebar activeTab="settings" />
      <main className="main-content">
        <TopBar title="Settings" />
        <div className="content-wrapper">
          <div className="settings-container">
            <div className="settings-section">
              <h3>Account Settings</h3>
              <div className="setting-item">
                <label>Username</label>
                <input type="text" defaultValue="admin" />
              </div>
              <div className="setting-item">
                <label>Email</label>
                <input type="email" defaultValue="admin@modelai.com" />
              </div>
            </div>
            
            <div className="settings-section">
              <h3>Application Preferences</h3>
              <div className="setting-item">
                <label>Theme</label>
                <select defaultValue="light">
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="system">System</option>
                </select>
              </div>
              <div className="setting-item">
                <label>Default Model Type</label>
                <select defaultValue="random-forest">
                  <option value="random-forest">Random Forest</option>
                  <option value="svm">SVM</option>
                  <option value="neural-network">Neural Network</option>
                </select>
              </div>
            </div>
            
            <div className="settings-actions">
              <button className="outline-btn">Cancel</button>
              <button className="primary-btn">Save Changes</button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}