// pages/admin/AdminDashboard.tsx
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../../store";
import { fetchDashboardStats } from "../../store/adminSlice";
import {
  Users,
  Building,
  Briefcase,
  Shield,
  FileText,
  UserCheck,
  Clock,
  TrendingUp,
  AlertCircle
} from "lucide-react";
import "../../assets/styles/AdminDashboard.scss";

const AdminDashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const { stats, statsLoading } = useAppSelector((state) => state.admin);
  const { user } = useAppSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchDashboardStats());
  }, [dispatch]);

  if (statsLoading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  const statsData = [
    {
      title: "Total Students",
      value: stats?.totalStudents || 0,
      icon: <Users />,
      color: "#667eea",
      link: "/admin/students",
      change: "+12%",
      trend: "up"
    },
    {
      title: "Total Companies",
      value: stats?.totalCompanies || 0,
      icon: <Building />,
      color: "#10b981",
      link: "/admin/companies",
      change: "+5%",
      trend: "up"
    },
    {
      title: "Verified Companies",
      value: stats?.verifiedCompanies || 0,
      icon: <Shield />,
      color: "#8b5cf6",
      link: "/admin/verification",
      change: "+3",
      trend: "up"
    },
    {
      title: "Pending Companies",
      value: stats?.pendingCompanies || 0,
      icon: <Clock />,
      color: "#f59e0b",
      link: "/admin/verification",
      change: "+2",
      trend: "up"
    },
    {
      title: "Total Internships",
      value: stats?.totalInternships || 0,
      icon: <Briefcase />,
      color: "#ef4444",
      link: "/admin/internships",
      change: "+8%",
      trend: "up"
    },
    {
      title: "Pending Internships",
      value: stats?.pendingInternships || 0,
      icon: <FileText />,
      color: "#ec4899",
      link: "/admin/internships",
      change: "New",
      trend: "neutral"
    },
    {
      title: "Total Users",
      value: stats?.totalUsers || 0,
      icon: <UserCheck />,
      color: "#06b6d4",
      link: "/admin/users",
      change: "+15%",
      trend: "up"
    },
    {
      title: "Active Users",
      value: stats?.activeUsers || 0,
      icon: <TrendingUp />,
      color: "#84cc16",
      link: "/admin/users",
      change: "+22%",
      trend: "up"
    }
  ];

  const quickActions = [
    {
      title: "Verify Companies",
      description: "Review and verify pending company registrations",
      icon: "🛡️",
      link: "/admin/verification",
      count: stats?.pendingCompanies || 0,
      variant: "primary"
    },
    {
      title: "Approve Internships",
      description: "Review and approve pending internship postings",
      icon: "✅",
      link: "/admin/internships",
      count: stats?.pendingInternships || 0,
      variant: "secondary"
    },
    {
      title: "Manage Users",
      description: "View and manage all system users",
      icon: "👥",
      link: "/admin/users",
      variant: "secondary"
    },
    {
      title: "View Analytics",
      description: "Access detailed system analytics and reports",
      icon: "📊",
      link: "/admin/analytics",
      variant: "secondary"
    }
  ];

  const recentActivities = [
    {
      id: 1,
      title: "New Company Registered",
      description: "Tech Innovations Inc. registered for verification",
      time: "10 minutes ago",
      icon: "🏢",
      type: "company"
    },
    {
      id: 2,
      title: "Internship Approved",
      description: "Frontend Developer internship approved",
      time: "2 hours ago",
      icon: "✅",
      type: "internship"
    },
    {
      id: 3,
      title: "Student Profile Updated",
      description: "John Doe updated his profile information",
      time: "5 hours ago",
      icon: "👨‍🎓",
      type: "student"
    },
    {
      id: 4,
      title: "System Maintenance",
      description: "Monthly system maintenance completed",
      time: "1 day ago",
      icon: "⚙️",
      type: "system"
    }
  ];

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="header-content">
          <h1>Welcome back, {user?.username}!</h1>
          <p className="header-subtitle">
            Here's an overview of your administration dashboard.
          </p>
        </div>
        <div className="header-status">
          <div className="admin-badge">
            <Shield size={16} />
            Super Administrator
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {statsData.map((stat, index) => (
          <Link to={stat.link} key={index} className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: `${stat.color}15` }}>
              <span style={{ color: stat.color }}>{stat.icon}</span>
            </div>
            <div className="stat-content">
              <div className="stat-main">
                <h3>{stat.value.toLocaleString()}</h3>
                <span className={`trend-indicator ${stat.trend}`}>
                  {stat.change}
                </span>
              </div>
              <p>{stat.title}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Main Content */}
      <div className="dashboard-content">
        {/* Left Column */}
        <div className="content-left">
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
                    <div className="action-header">
                      <h4>{action.title}</h4>
                      {action.count !== undefined && action.count > 0 && (
                        <span className="action-count">{action.count}</span>
                      )}
                    </div>
                    <p>{action.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* System Status */}
          <div className="system-status-card">
            <div className="card-header">
              <h2>System Status</h2>
            </div>
            <div className="status-grid">
              <div className="status-item online">
                <span className="status-dot"></span>
                <div className="status-info">
                  <h4>API Server</h4>
                  <p>Running smoothly</p>
                </div>
              </div>
              <div className="status-item online">
                <span className="status-dot"></span>
                <div className="status-info">
                  <h4>Database</h4>
                  <p>Connected & healthy</p>
                </div>
              </div>
              <div className="status-item warning">
                <span className="status-dot"></span>
                <div className="status-info">
                  <h4>Storage</h4>
                  <p>75% used</p>
                </div>
              </div>
              <div className="status-item online">
                <span className="status-dot"></span>
                <div className="status-info">
                  <h4>Backup</h4>
                  <p>Last backup: Today</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="content-right">
          {/* Recent Activities */}
          <div className="activities-card">
            <div className="card-header">
              <h2>Recent Activities</h2>
              <Link to="/admin/activities" className="view-all">
                View All
              </Link>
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

          {/* Pending Tasks */}
          <div className="tasks-card">
            <div className="card-header">
              <h2>Pending Tasks</h2>
            </div>
            <div className="tasks-list">
              {stats?.pendingCompanies ? (
                <div className="task-item">
                  <div className="task-content">
                    <h4>Verify Companies</h4>
                    <p>{stats.pendingCompanies} companies waiting for verification</p>
                  </div>
                  <Link to="/admin/verification" className="task-action">
                    Review
                  </Link>
                </div>
              ) : null}
              
              {stats?.pendingInternships ? (
                <div className="task-item">
                  <div className="task-content">
                    <h4>Approve Internships</h4>
                    <p>{stats.pendingInternships} internships pending approval</p>
                  </div>
                  <Link to="/admin/internships" className="task-action">
                    Review
                  </Link>
                </div>
              ) : null}
              
              <div className="task-item">
                <div className="task-content">
                  <h4>Update System Settings</h4>
                  <p>Review and update system configuration</p>
                </div>
                <Link to="/admin/settings" className="task-action">
                  Configure
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;