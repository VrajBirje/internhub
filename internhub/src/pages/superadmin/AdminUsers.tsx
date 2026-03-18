// pages/admin/AdminUsers.tsx
import React, { useEffect, useState } from "react";
import { useAppSelector, useAppDispatch } from "../../store";
import { fetchUsers, toggleUserStatus } from "../../store/adminSlice";
import { Users, Search, Filter, ToggleLeft, ToggleRight, Mail, User, Shield, Download } from "lucide-react";
import "../../assets/styles/AdminUsers.scss";

const AdminUsers: React.FC = () => {
  const dispatch = useAppDispatch();
  const { users, usersLoading, usersPagination } = useAppSelector((state) => state.admin);
  
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [filter, setFilter] = useState<"all" | "active" | "inactive" | "type">("all");
  const [userTypeFilter, setUserTypeFilter] = useState<"all" | "student" | "company" | "superadmin">("all");

  useEffect(() => {
    dispatch(fetchUsers({ page: currentPage, limit: 10 }));
  }, [dispatch, currentPage]);

  const handleToggleStatus = async (userId: string) => {
    if (window.confirm("Are you sure you want to toggle this user's status?")) {
      await dispatch(toggleUserStatus(userId));
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.userType.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesFilter = true;
    if (filter === "active") matchesFilter = user.isActive;
    if (filter === "inactive") matchesFilter = !user.isActive;
    if (filter === "type") matchesFilter = userTypeFilter === "all" || user.userType === userTypeFilter;
    
    return matchesSearch && matchesFilter;
  });

  const getUserTypeIcon = (type: string) => {
    switch (type) {
      case "student":
        return <User size={14} />;
      case "company":
        return <Shield size={14} />;
      case "superadmin":
        return <Shield size={14} />;
      default:
        return <User size={14} />;
    }
  };

  const getUserTypeColor = (type: string) => {
    switch (type) {
      case "student":
        return "#3b82f6";
      case "company":
        return "#10b981";
      case "superadmin":
        return "#8b5cf6";
      default:
        return "#6b7280";
    }
  };

  return (
    <div className="admin-users">
      <div className="page-header">
        <div className="header-content">
          <h1>
            <Users size={24} />
            Users Management
          </h1>
          <p>Manage all system users and their access</p>
        </div>
        <div className="header-stats">
          <div className="stat-item">
            <span className="stat-value">{users.length}</span>
            <span className="stat-label">Total Users</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">
              {users.filter(u => u.isActive).length}
            </span>
            <span className="stat-label">Active</span>
          </div>
        </div>
      </div>

      <div className="page-toolbar">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search users by username, email, type..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="toolbar-actions">
          <div className="filter-group">
            <div className="filter-tabs">
              <button 
                className={`filter-tab ${filter === "all" ? "active" : ""}`}
                onClick={() => setFilter("all")}
              >
                All
              </button>
              <button 
                className={`filter-tab ${filter === "active" ? "active" : ""}`}
                onClick={() => setFilter("active")}
              >
                Active
              </button>
              <button 
                className={`filter-tab ${filter === "inactive" ? "active" : ""}`}
                onClick={() => setFilter("inactive")}
              >
                Inactive
              </button>
              <button 
                className={`filter-tab ${filter === "type" ? "active" : ""}`}
                onClick={() => setFilter("type")}
              >
                By Type
              </button>
            </div>
            
            {filter === "type" && (
              <div className="type-filters">
                <select
                  value={userTypeFilter}
                  onChange={(e) => setUserTypeFilter(e.target.value as any)}
                  className="type-select"
                >
                  <option value="all">All Types</option>
                  <option value="student">Students</option>
                  <option value="company">Companies</option>
                  <option value="superadmin">Admins</option>
                </select>
              </div>
            )}
          </div>
          
          <button className="export-btn">
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      <div className="users-table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Type</th>
              <th>Email Verified</th>
              <th>Last Login</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {usersLoading ? (
              <tr>
                <td colSpan={7} className="loading-row">
                  Loading users...
                </td>
              </tr>
            ) : filteredUsers.length === 0 ? (
              <tr>
                <td colSpan={7} className="empty-row">
                  No users found
                </td>
              </tr>
            ) : (
              filteredUsers.map((user) => (
                <tr key={user._id}>
                  <td>
                    <div className="user-cell">
                      <div 
                        className="user-avatar"
                        style={{ backgroundColor: getUserTypeColor(user.userType) }}
                      >
                        {getUserTypeIcon(user.userType)}
                      </div>
                      <div className="user-info">
                        <strong>{user.username}</strong>
                        <small>Joined: {new Date(user.createdAt).toLocaleDateString()}</small>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="email-cell">
                      <Mail size={14} />
                      <span>{user.email}</span>
                    </div>
                  </td>
                  <td>
                    <span 
                      className="user-type-badge"
                      style={{ 
                        backgroundColor: `${getUserTypeColor(user.userType)}15`,
                        color: getUserTypeColor(user.userType)
                      }}
                    >
                      {getUserTypeIcon(user.userType)}
                      {user.userType.charAt(0).toUpperCase() + user.userType.slice(1)}
                    </span>
                  </td>
                  <td>
                    <span className={`verification-badge ${user.emailVerified ? 'verified' : 'pending'}`}>
                      {user.emailVerified ? "Verified" : "Pending"}
                    </span>
                  </td>
                  <td>
                    {user.lastLogin ? (
                      <span className="last-login">
                        {new Date(user.lastLogin).toLocaleDateString()}
                      </span>
                    ) : (
                      <span className="never-logged">Never</span>
                    )}
                  </td>
                  <td>
                    <button
                      className={`status-toggle ${user.isActive ? 'active' : 'inactive'}`}
                      onClick={() => handleToggleStatus(user._id)}
                    >
                      {user.isActive ? (
                        <>
                          <ToggleRight size={16} />
                          <span>Active</span>
                        </>
                      ) : (
                        <>
                          <ToggleLeft size={16} />
                          <span>Inactive</span>
                        </>
                      )}
                    </button>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="action-btn view">
                        View
                      </button>
                      <button className="action-btn reset">
                        Reset Password
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {usersPagination.totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-btn"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => prev - 1)}
          >
            Previous
          </button>
          
          <div className="page-numbers">
            {Array.from({ length: Math.min(5, usersPagination.totalPages) }, (_, i) => {
              const pageNum = i + 1;
              return (
                <button
                  key={pageNum}
                  className={`page-number ${currentPage === pageNum ? 'active' : ''}`}
                  onClick={() => setCurrentPage(pageNum)}
                >
                  {pageNum}
                </button>
              );
            })}
          </div>
          
          <button
            className="pagination-btn"
            disabled={currentPage === usersPagination.totalPages}
            onClick={() => setCurrentPage(prev => prev + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;