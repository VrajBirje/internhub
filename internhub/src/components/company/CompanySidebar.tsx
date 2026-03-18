// layouts/CompanySidebar.tsx
import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Briefcase,
  FileText,
  Users,
  BarChart3,
  Settings,
  User,
  Building
} from "lucide-react";
import "../../assets/styles/CompanySidebar.scss";

interface CompanySidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const CompanySidebar: React.FC<CompanySidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const navItems = [
    { path: "/company", label: "Dashboard", icon: <Home size={20} /> },
    { path: "/company/profile", label: "Company Profile", icon: <Building size={20} /> },
    { path: "/company/internships", label: "Internships", icon: <Briefcase size={20} /> },
    { path: "/company/applications", label: "Applications", icon: <FileText size={20} /> },
    { path: "/company/team", label: "Team Members", icon: <Users size={20} /> },
    { path: "/company/analytics", label: "Analytics", icon: <BarChart3 size={20} /> },
    { path: "/company/settings", label: "Settings", icon: <Settings size={20} /> },
  ];

  return (
    <>
      {isOpen && (
        <div className="sidebar-overlay" onClick={onClose} />
      )}
      
      <aside className={`company-sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <div className="company-info">
            <div className="company-avatar">
              <Building size={24} />
            </div>
            <div className="company-details">
              <h3>Company</h3>
              <small>Management Portal</small>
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
              <User size={20} />
            </div>
            <div className="profile-info">
              <strong>Admin</strong>
              <small>Company Account</small>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default CompanySidebar;