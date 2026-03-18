// layouts/AdminNavbar.tsx
import React from "react";
import { Link } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../../store";
import { logout } from "../../store/authSlice";
import { Bell, Menu, X, Shield } from "lucide-react";
import "../../assets/styles/AdminNavbar.scss";

interface AdminNavbarProps {
  onMenuClick: () => void;
  sidebarOpen: boolean;
}

const AdminNavbar: React.FC<AdminNavbarProps> = ({ onMenuClick, sidebarOpen }) => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <nav className="admin-navbar">
      <div className="navbar-left">
        <button 
          className="menu-toggle" 
          onClick={onMenuClick}
          aria-label={sidebarOpen ? "Close menu" : "Open menu"}
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        
        <Link to="/admin" className="navbar-brand">
          <div className="brand-logo">
            <span className="logo-icon">🛡️</span>
            <span className="brand-text">Admin Portal</span>
          </div>
        </Link>
      </div>

      <div className="navbar-right">
        <div className="navbar-actions">
          <button className="notification-btn" aria-label="Notifications">
            <Bell size={20} />
            <span className="notification-count">5</span>
          </button>
          
          <div className="user-dropdown">
            <div className="user-avatar">
              <Shield size={20} />
            </div>
            
            <div className="dropdown-content">
              <div className="user-info">
                <strong>{user?.username || "Admin"}</strong>
                <small>{user?.email}</small>
                <span className="user-badge">Super Admin</span>
              </div>
              
              <div className="dropdown-menu">
                <Link to="/admin/profile" className="dropdown-item">
                  <span className="item-icon">👤</span>
                  My Profile
                </Link>
                <Link to="/admin/settings" className="dropdown-item">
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

export default AdminNavbar;