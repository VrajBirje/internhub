// pages/admin/AdminAnalytics.tsx
import React, { useEffect, useState } from "react";
import { useAppSelector } from "../../store";
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Building, 
  Briefcase, 
  Download,
  Calendar,
  Filter
} from "lucide-react";
import "../../assets/styles/AdminAnalytics.scss";

const AdminAnalytics: React.FC = () => {
  const { stats } = useAppSelector((state) => state.admin);
  const [timeRange, setTimeRange] = useState<"week" | "month" | "year">("month");

  // Mock data for charts
  const userGrowthData = {
    week: [65, 78, 85, 92, 98, 105, 120],
    month: [50, 65, 78, 85, 92, 98, 105, 120, 135, 150, 165, 180],
    year: [100, 120, 140, 160, 180, 200, 220, 240, 260, 280, 300, 320]
  };

  const categoryData = [
    { name: "Web Development", value: 35, color: "#667eea" },
    { name: "Mobile Development", value: 25, color: "#10b981" },
    { name: "Data Science", value: 20, color: "#f59e0b" },
    { name: "UI/UX Design", value: 15, color: "#ec4899" },
    { name: "Other", value: 5, color: "#8b5cf6" }
  ];

  const monthlyStats = [
    { month: "Jan", students: 45, companies: 12, internships: 30 },
    { month: "Feb", students: 52, companies: 15, internships: 35 },
    { month: "Mar", students: 48, companies: 14, internships: 32 },
    { month: "Apr", students: 60, companies: 18, internships: 40 },
    { month: "May", students: 65, companies: 20, internships: 45 },
    { month: "Jun", students: 70, companies: 22, internships: 50 }
  ];

  const topCompanies = [
    { name: "Tech Corp Inc.", internships: 15, students: 120 },
    { name: "Digital Solutions", internships: 12, students: 95 },
    { name: "Innovate Labs", internships: 10, students: 80 },
    { name: "Code Masters", internships: 8, students: 65 },
    { name: "Data Systems", internships: 6, students: 50 }
  ];

  return (
    <div className="admin-analytics">
      <div className="page-header">
        <div className="header-content">
          <h1>
            <BarChart3 size={24} />
            Analytics Dashboard
          </h1>
          <p>System analytics and performance metrics</p>
        </div>
        <div className="header-actions">
          <div className="time-range">
            <button 
              className={`time-btn ${timeRange === "week" ? "active" : ""}`}
              onClick={() => setTimeRange("week")}
            >
              Week
            </button>
            <button 
              className={`time-btn ${timeRange === "month" ? "active" : ""}`}
              onClick={() => setTimeRange("month")}
            >
              Month
            </button>
            <button 
              className={`time-btn ${timeRange === "year" ? "active" : ""}`}
              onClick={() => setTimeRange("year")}
            >
              Year
            </button>
          </div>
          <button className="export-btn">
            <Download size={16} />
            Export Report
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="summary-card">
          <div className="card-icon" style={{ backgroundColor: "rgba(59, 130, 246, 0.1)" }}>
            <Users size={24} color="#3b82f6" />
          </div>
          <div className="card-content">
            <h3>{stats?.totalStudents || 0}</h3>
            <p>Total Students</p>
            <span className="trend up">+12% this month</span>
          </div>
        </div>
        
        <div className="summary-card">
          <div className="card-icon" style={{ backgroundColor: "rgba(16, 185, 129, 0.1)" }}>
            <Building size={24} color="#10b981" />
          </div>
          <div className="card-content">
            <h3>{stats?.totalCompanies || 0}</h3>
            <p>Total Companies</p>
            <span className="trend up">+5% this month</span>
          </div>
        </div>
        
        <div className="summary-card">
          <div className="card-icon" style={{ backgroundColor: "rgba(245, 158, 11, 0.1)" }}>
            <Briefcase size={24} color="#f59e0b" />
          </div>
          <div className="card-content">
            <h3>{stats?.totalInternships || 0}</h3>
            <p>Total Internships</p>
            <span className="trend up">+8% this month</span>
          </div>
        </div>
        
        <div className="summary-card">
          <div className="card-icon" style={{ backgroundColor: "rgba(139, 92, 246, 0.1)" }}>
            <TrendingUp size={24} color="#8b5cf6" />
          </div>
          <div className="card-content">
            <h3>{stats?.activeUsers || 0}</h3>
            <p>Active Users</p>
            <span className="trend up">+22% this month</span>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        {/* User Growth Chart */}
        <div className="chart-card large">
          <div className="chart-header">
            <h3>User Growth</h3>
            <div className="chart-legend">
              <span className="legend-item">
                <span className="legend-dot" style={{ backgroundColor: "#667eea" }}></span>
                Total Users
              </span>
            </div>
          </div>
          <div className="chart-container">
            <div className="bar-chart">
              {userGrowthData[timeRange].map((value, index) => (
                <div key={index} className="bar-container">
                  <div 
                    className="bar" 
                    style={{ 
                      height: `${(value / Math.max(...userGrowthData[timeRange])) * 100}%`,
                      backgroundColor: "#667eea"
                    }}
                  />
                  <span className="bar-label">{value}</span>
                </div>
              ))}
            </div>
            <div className="chart-axis">
              {timeRange === "week" 
                ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
                : timeRange === "month"
                ? ["Week 1", "Week 2", "Week 3", "Week 4"]
                : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
              }
            </div>
          </div>
        </div>

        {/* Categories Distribution */}
        <div className="chart-card">
          <div className="chart-header">
            <h3>Internship Categories</h3>
          </div>
          <div className="pie-chart">
            {categoryData.map((item, index) => (
              <div key={item.name} className="pie-segment">
                <div 
                  className="segment" 
                  style={{ 
                    backgroundColor: item.color,
                    width: `${item.value}%`
                  }}
                />
                <div className="segment-label">
                  <span 
                    className="segment-color" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="segment-name">{item.name}</span>
                  <span className="segment-value">{item.value}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tables Section */}
      <div className="tables-section">
        {/* Monthly Statistics */}
        <div className="table-card">
          <div className="table-header">
            <h3>Monthly Statistics</h3>
            <button className="filter-btn">
              <Filter size={16} />
              Filter
            </button>
          </div>
          <div className="table-container">
            <table className="stats-table">
              <thead>
                <tr>
                  <th>Month</th>
                  <th>New Students</th>
                  <th>New Companies</th>
                  <th>New Internships</th>
                  <th>Growth</th>
                </tr>
              </thead>
              <tbody>
                {monthlyStats.map((stat, index) => {
                  const growth = index > 0 
                    ? Math.round(((stat.students - monthlyStats[index-1].students) / monthlyStats[index-1].students) * 100)
                    : 0;
                  
                  return (
                    <tr key={stat.month}>
                      <td>
                        <div className="month-cell">
                          <Calendar size={14} />
                          <span>{stat.month}</span>
                        </div>
                      </td>
                      <td>{stat.students}</td>
                      <td>{stat.companies}</td>
                      <td>{stat.internships}</td>
                      <td>
                        <span className={`growth-indicator ${growth >= 0 ? 'positive' : 'negative'}`}>
                          {growth >= 0 ? '+' : ''}{growth}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Companies */}
        <div className="table-card">
          <div className="table-header">
            <h3>Top Performing Companies</h3>
          </div>
          <div className="table-container">
            <table className="companies-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Internships Posted</th>
                  <th>Students Applied</th>
                  <th>Engagement Rate</th>
                </tr>
              </thead>
              <tbody>
                {topCompanies.map((company, index) => {
                  const engagementRate = Math.round((company.students / company.internships) * 10);
                  
                  return (
                    <tr key={company.name}>
                      <td>
                        <div className="company-cell">
                          <span className="rank">{index + 1}</span>
                          <span className="name">{company.name}</span>
                        </div>
                      </td>
                      <td>{company.internships}</td>
                      <td>{company.students}</td>
                      <td>
                        <div className="engagement-bar">
                          <div 
                            className="engagement-fill"
                            style={{ width: `${engagementRate}%` }}
                          />
                          <span className="engagement-value">{engagementRate}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;