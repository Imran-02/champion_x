import { Link } from 'react-router-dom';
import { FiHome, FiSettings, FiBarChart2, FiUser } from 'react-icons/fi';

export default function Sidebar({ activeTab }) {
  return (
    <nav className="sidebar">
      <div className="logo-container">
        <h1 className="logo">Model<span>AI</span></h1>
      </div>
      <ul className="nav-links">
        <li className={activeTab === 'dashboard' ? 'active' : ''}>
          <Link to="/">
            <FiHome className="nav-icon" />
            <span>Dashboard</span>
          </Link>
        </li>
        <li className={activeTab === 'model' ? 'active' : ''}>
          <Link to="/model">
            <FiBarChart2 className="nav-icon" />
            <span>Model</span>
          </Link>
        </li>
        <li className={activeTab === 'settings' ? 'active' : ''}>
          <Link to="/settings">
            <FiSettings className="nav-icon" />
            <span>Settings</span>
          </Link>
        </li>
      </ul>
      <div className="user-profile">
        <FiUser className="user-icon" />
        <span>Admin</span>
      </div>
    </nav>
  );
}