// pages/company/CompanyDashboard.tsx
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../../store";
import { fetchCompanyProfile } from "../../store/CompanySlice";
import {
  Building,
  Briefcase,
  Users,
  FileCheck,
  TrendingUp,
  Clock,
  AlertCircle
} from "lucide-react";
import "../../assets/styles/CompanyDashboard.scss";

const CompanyDashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const { profile, loading } = useAppSelector((state) => state.company);
  const { user } = useAppSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchCompanyProfile());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  const stats = [
    {
      title: "Active Internships",
      value: "0",
      icon: <Briefcase />,
      color: "var(--primary)",
      link: "/company/internships"
    },
    {
      title: "Total Applications",
      value: "0",
      icon: <FileCheck />,
      color: "#10b981",
      link: "/company/applications"
    },
    {
      title: "Team Members",
      value: "1",
      icon: <Users />,
      color: "#8b5cf6",
      link: "/company/team"
    },
    {
      title: "Profile Completion",
      value: `${profile?.profileCompletion || 0}%`,
      icon: <TrendingUp />,
      color: "#f59e0b",
      link: "/company/profile"
    }
  ];

  const quickActions = [
    {
      title: "Post New Internship",
      description: "Create and publish a new internship opportunity",
      icon: "➕",
      link: "/company/internships/new",
      variant: "primary"
    },
    {
      title: "View Applications",
      description: "Review and manage candidate applications",
      icon: "📄",
      link: "/company/applications",
      variant: "secondary"
    },
    {
      title: "Update Profile",
      description: "Keep your company information up to date",
      icon: "🏢",
      link: "/company/profile",
      variant: "secondary"
    },
    {
      title: "Invite Team",
      description: "Add team members to collaborate",
      icon: "👥",
      link: "/company/team/invite",
      variant: "secondary"
    }
  ];

  const recentActivities = [
    {
      id: 1,
      title: "Profile Updated",
      description: "Company details were updated",
      time: "2 hours ago",
      icon: "✏️"
    },
    {
      id: 2,
      title: "Welcome to InternHub",
      description: "Your company account was created successfully",
      time: "1 day ago",
      icon: "🎉"
    }
  ];

  return (
    <div className="company-dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="header-content">
          <h1>Welcome back, {user?.username}!</h1>
          <p className="header-subtitle">
            Here's what's happening with your company today.
          </p>
        </div>
        <div className="header-status">
          <div className={`verification-badge ${profile?.isVerified ? 'verified' : 'pending'}`}>
            {profile?.isVerified ? '✓ Verified Company' : '⏳ Verification Pending'}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <Link to={stat.link} key={index} className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: `${stat.color}15` }}>
              <span style={{ color: stat.color }}>{stat.icon}</span>
            </div>
            <div className="stat-content">
              <h3>{stat.value}</h3>
              <p>{stat.title}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Main Content */}
      <div className="dashboard-content">
        {/* Left Column */}
        <div className="content-left">
          {/* Company Profile Card */}
          <div className="profile-card">
            <div className="card-header">
              <h2>
                <Building size={20} />
                Company Profile
              </h2>
              <Link to="/company/profile" className="edit-link">
                Edit Profile
              </Link>
            </div>
            
            {profile ? (
              <div className="profile-content">
                <div className="profile-summary">
                  <div className="company-logo">
                    {profile.logoUrl ? (
                      <img src={profile.logoUrl} alt={profile.companyName} />
                    ) : (
                      <div className="logo-placeholder">
                        <Building size={32} />
                      </div>
                    )}
                  </div>
                  <div className="company-info">
                    <h3>{profile.companyName}</h3>
                    <p className="industry">{profile.industry}</p>
                    <div className="company-details">
                      <span className="detail-item">
                        <strong>Size:</strong> {profile.companySize}
                      </span>
                      <span className="detail-item">
                        <strong>Founded:</strong> {profile.foundedYear}
                      </span>
                      <span className="detail-item">
                        <strong>Website:</strong>
                        <a href={profile.websiteUrl} target="_blank" rel="noopener noreferrer">
                          {profile.websiteUrl}
                        </a>
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="completion-progress">
                  <div className="progress-header">
                    <span>Profile Completion</span>
                    <span>{profile.profileCompletion}%</span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${profile.profileCompletion}%` }}
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="no-profile">
                <AlertCircle size={48} />
                <p>Complete your company profile to start posting internships</p>
                <Link to="/company/profile" className="btn-primary">
                  Complete Profile
                </Link>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="quick-actions-card">
            <div className="card-header">
              <h2>Quick Actions</h2>
            </div>
            <div className="actions-grid">
              {quickActions.map((action, index) => (
                <Link 
                  to={action.link} 
                  key={index}
                  className={`action-item ${action.variant}`}
                >
                  <span className="action-icon">{action.icon}</span>
                  <div className="action-content">
                    <h4>{action.title}</h4>
                    <p>{action.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="content-right">
          {/* Recent Activities */}
          <div className="activities-card">
            <div className="card-header">
              <h2>
                <Clock size={20} />
                Recent Activities
              </h2>
            </div>
            <div className="activities-list">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="activity-item">
                  <span className="activity-icon">{activity.icon}</span>
                  <div className="activity-content">
                    <h4>{activity.title}</h4>
                    <p>{activity.description}</p>
                    <span className="activity-time">{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Tasks */}
          <div className="tasks-card">
            <div className="card-header">
              <h2>Upcoming Tasks</h2>
            </div>
            <div className="tasks-list">
              <div className="task-item">
                <div className="task-content">
                  <h4>Post Your First Internship</h4>
                  <p>Start attracting talented interns</p>
                </div>
                <Link to="/company/internships/new" className="task-action">
                  Get Started
                </Link>
              </div>
              <div className="task-item">
                <div className="task-content">
                  <h4>Complete Company Verification</h4>
                  <p>Increase trust with candidates</p>
                </div>
                <Link to="/company/profile" className="task-action">
                  Verify Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyDashboard;