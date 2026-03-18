// components/student/StudentNavbar.tsx
import React from "react";
import { Link } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../../store";
import { logout } from "../../store/authSlice";
import { Bell, Menu, X, User } from "lucide-react";
import "../../assets/styles/StudentNavbar.scss";

interface StudentNavbarProps {
  onMenuClick: () => void;
  sidebarOpen: boolean;
}

const StudentNavbar: React.FC<StudentNavbarProps> = ({ onMenuClick, sidebarOpen }) => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <nav className="student-navbar">
      <div className="navbar-left">
        <button
          className="menu-toggle"
          onClick={onMenuClick}
          aria-label={sidebarOpen ? "Close menu" : "Open menu"}
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <Link to="/student" className="navbar-brand">
          <div className="brand-logo">
            <span className="logo-icon">🎓</span>
            <span className="brand-text">Student Portal</span>
          </div>
        </Link>
      </div>

      <div className="navbar-right">
        <div className="navbar-actions">
          <button className="notification-btn" aria-label="Notifications">
            <Bell size={20} />
            <span className="notification-count">2</span>
          </button>

          <div className="user-dropdown">
            <div className="user-avatar">
              <User size={20} />
            </div>
            <div className="user-info">
              <span className="user-name">{user?.username || 'Student'}</span>
              <span className="user-role">Student</span>
            </div>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default StudentNavbar;