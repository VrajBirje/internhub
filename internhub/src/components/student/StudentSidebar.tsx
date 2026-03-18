// components/student/StudentSidebar.tsx
import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  User,
  Briefcase,
  Code,
  FolderOpen,
  FileText,
  Bookmark,
  ClipboardList,
  GraduationCap
} from "lucide-react";
import "../../assets/styles/StudentSidebar.scss";

interface StudentSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const StudentSidebar: React.FC<StudentSidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const navItems = [
    { path: "/student", label: "Dashboard", icon: <Home size={20} /> },
    { path: "/student/profile", label: "Profile", icon: <User size={20} /> },
    { path: "/student/experience", label: "Experience", icon: <Briefcase size={20} /> },
    { path: "/student/skills", label: "Skills", icon: <Code size={20} /> },
    { path: "/student/projects", label: "Projects", icon: <FolderOpen size={20} /> },
    { path: "/student/resume", label: "Resume", icon: <FileText size={20} /> },
    { path: "/student/saved", label: "Saved", icon: <Bookmark size={20} /> },
    { path: "/student/applications", label: "Applications", icon: <ClipboardList size={20} /> },
  ];

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? "visible" : ""}`} onClick={onClose} />

      <aside className={`student-sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <div className="student-info">
            <div className="student-avatar">
              <GraduationCap size={24} />
            </div>
            <div className="student-details">
              <h3>Student</h3>
              <small>Portal</small>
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
              <div className="nav-icon">{item.icon}</div>
              <span className="nav-label">{item.label}</span>
              {location.pathname === item.path && <div className="active-indicator" />}
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="profile-card">
            <div className="profile-avatar">
              <User size={18} />
            </div>
            <div className="profile-info">
              <strong>My Profile</strong>
              <small>Manage your account</small>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default StudentSidebar;