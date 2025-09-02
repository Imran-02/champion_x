import { FiHelpCircle } from 'react-icons/fi';

export default function TopBar({ title }) {
  return (
    <header className="top-bar">
      <h2 className="page-title">{title}</h2>
      <div className="header-actions">
        <button className="help-btn">
          <FiHelpCircle />
        </button>
        <div className="notifications">3</div>
      </div>
    </header>
  );
}