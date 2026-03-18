// layouts/AdminSidebar.tsx
import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Users,
  Building,
  Briefcase,
  FileText,
  BarChart3,
  Settings,
  Shield,
  UserCheck,
  Clock
} from "lucide-react";
import "../../assets/styles/AdminSidebar.scss";

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const AdminSidebar: React.FC<AdminSidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const navItems = [
    { path: "/admin", label: "Dashboard", icon: <Home size={20} /> },
    { path: "/admin/students", label: "Students", icon: <Users size={20} /> },
    { path: "/admin/companies", label: "Companies", icon: <Building size={20} /> },
    { path: "/admin/internships", label: "Internships", icon: <Briefcase size={20} /> },
    { path: "/admin/users", label: "Users", icon: <UserCheck size={20} /> },
    { path: "/admin/verification", label: "Verification", icon: <Shield size={20} /> },
    { path: "/admin/analytics", label: "Analytics", icon: <BarChart3 size={20} /> },
    { path: "/admin/settings", label: "Settings", icon: <Settings size={20} /> },
  ];

  return (
    <>
      {isOpen && (
        <div className="sidebar-overlay" onClick={onClose} />
      )}
      
      <aside className={`admin-sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <div className="admin-info">
            <div className="admin-avatar">
              <Shield size={24} />
            </div>
            <div className="admin-details">
              <h3>Admin Panel</h3>
              <small>Super Admin Dashboard</small>
            </div>
          </div>
        </div>
        
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${location.pathname === item.path ? "active" : ""}`}
              onClick={onClose}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
              {location.pathname === item.path && (
                <span className="active-indicator" />
              )}
            </Link>
          ))}
        </nav>
        
        <div className="sidebar-footer">
          <div className="profile-card">
            <div className="profile-avatar">
              <Shield size={20} />
            </div>
            <div className="profile-info">
              <strong>Super Admin</strong>
              <small>System Administrator</small>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;