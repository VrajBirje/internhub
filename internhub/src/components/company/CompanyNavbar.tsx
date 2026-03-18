// layouts/CompanyNavbar.tsx
import React from "react";
import { Link } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../../store";
import { logout } from "../../store/authSlice";
import { Bell, Menu, X } from "lucide-react";
import "../../assets/styles/CompanyNavbar.scss";

interface CompanyNavbarProps {
  onMenuClick: () => void;
  sidebarOpen: boolean;
}

const CompanyNavbar: React.FC<CompanyNavbarProps> = ({ onMenuClick, sidebarOpen }) => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <nav className="company-navbar">
      <div className="navbar-left">
        <button 
          className="menu-toggle" 
          onClick={onMenuClick}
          aria-label={sidebarOpen ? "Close menu" : "Open menu"}
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        
        <Link to="/company" className="navbar-brand">
          <div className="brand-logo">
            <span className="logo-icon">🏢</span>
            <span className="brand-text">Company Portal</span>
          </div>
        </Link>
      </div>

      <div className="navbar-right">
        <div className="navbar-actions">
          <button className="notification-btn" aria-label="Notifications">
            <Bell size={20} />
            <span className="notification-count">3</span>
          </button>
          
          <div className="user-dropdown">
            <div className="user-avatar">
              <span className="avatar-initial">
                {user?.username?.charAt(0).toUpperCase() || "C"}
              </span>
            </div>
            
            <div className="dropdown-content">
              <div className="user-info">
                <strong>{user?.username}</strong>
                <small>{user?.email}</small>
                <span className="user-badge">Company</span>
              </div>
              
              <div className="dropdown-menu">
                <Link to="/company/profile" className="dropdown-item">
                  <span className="item-icon">👤</span>
                  My Profile
                </Link>
                <Link to="/company/settings" className="dropdown-item">
                  <span className="item-icon">⚙️</span>
                  Settings
                </Link>
                <div className="dropdown-divider"></div>
                <button onClick={handleLogout} className="dropdown-item logout">
                  <span className="item-icon">🚪</span>
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default CompanyNavbar;