// pages/admin/AdminInternships.tsx
import React, { useEffect, useState } from "react";
import { useAppSelector, useAppDispatch } from "../../store";
import {
  fetchPendingInternships,
  fetchAllInternships,
  searchInternships,
  approveInternship,
  rejectInternship
} from "../../store/adminSlice";
import { Briefcase, Search, Filter, Eye, Check, X, Clock, MapPin } from "lucide-react";
import "../../assets/styles/AdminInternships.scss";

const AdminInternships: React.FC = () => {
  const dispatch = useAppDispatch();
  const {
    pendingInternships,
    pendingInternshipsLoading,
    internships,
    internshipsLoading,
    internshipsPagination
  } = useAppSelector((state) => state.admin);

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [filter, setFilter] = useState<"all" | "pending" | "approved" | "rejected">("pending");
  const [rejectReason, setRejectReason] = useState("");
  const [showRejectModal, setShowRejectModal] = useState<string | null>(null);
  const [locationFilter, setLocationFilter] = useState<string>("");
  const [stipendFilter, setStipendFilter] = useState<string>("");

  useEffect(() => {
    if (filter === "pending") {
      dispatch(fetchPendingInternships({ page: currentPage, limit: 10 }));
    } else {
      dispatch(fetchAllInternships({ 
        page: currentPage, 
        limit: 10,
        locationType: locationFilter,
        isPaid: stipendFilter
      }));
    }
  }, [dispatch, currentPage, filter, locationFilter, stipendFilter]);

  useEffect(() => {
    // Debounce search
    const searchTimer = setTimeout(() => {
      if (searchTerm.trim() !== "") {
        dispatch(searchInternships({ 
          query: searchTerm,
          page: currentPage, 
          limit: 10,
          locationType: locationFilter
        }));
      }
    }, 500);

    return () => clearTimeout(searchTimer);
  }, [dispatch, searchTerm, currentPage, locationFilter]);

  const handleApproveInternship = async (internshipId: string) => {
    if (window.confirm("Are you sure you want to approve this internship?")) {
      await dispatch(approveInternship(internshipId));
      // Refresh the data after approval
      if (filter === "pending") {
        dispatch(fetchPendingInternships({ page: currentPage, limit: 10 }));
      } else {
        dispatch(fetchAllInternships({ 
          page: currentPage, 
          limit: 10,
          locationType: locationFilter,
          isPaid: stipendFilter
        }));
      }
    }
  };

  const handleRejectInternship = async (internshipId: string, reason: string) => {
    if (reason.trim() === "") {
      alert("Please provide a rejection reason");
      return;
    }

    await dispatch(rejectInternship({ internshipId, reason }));
    setShowRejectModal(null);
    setRejectReason("");
    
    // Refresh the data after rejection
    if (filter === "pending") {
      dispatch(fetchPendingInternships({ page: currentPage, limit: 10 }));
    } else {
      dispatch(fetchAllInternships({ 
        page: currentPage, 
        limit: 10,
        locationType: locationFilter,
        isPaid: stipendFilter
      }));
    }
  };

  // Determine which data source to use based on filter and search
  let dataSource = filter === "pending" ? pendingInternships : internships;
  let isLoading = filter === "pending" ? pendingInternshipsLoading : internshipsLoading;

  // Filter internships based on status when not using pending filter
  if (filter !== "pending" && filter !== "all") {
    dataSource = dataSource.filter(internship => {
      if (filter === "approved") return internship.status === "approved" || internship.approval_status === "Approved";
      if (filter === "rejected") return internship.status === "rejected" || internship.approval_status === "Rejected";
      return true;
    });
  }

  // Additional client-side filtering for search when not using search API
  if (searchTerm.trim() !== "" && !(filter === "pending" && searchTerm)) {
    dataSource = dataSource.filter(internship => {
      return (
        internship.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        internship.company?.companyName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        internship.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (internship.skills_required || internship.skills || []).some((skill: string) =>
          skill.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    });
  }

  // Count pending internships
  const pendingCount = pendingInternships.filter(i => 
    i.status === "pending" || i.approval_status === "Pending"
  ).length;

  return (
    <div className="admin-internships">
      <div className="page-header">
        <div className="header-content">
          <h1>
            <Briefcase size={24} />
            Internships Management
          </h1>
          <p>Review and approve internship postings</p>
        </div>
        {pendingCount > 0 && (
          <div className="header-badge">
            <Clock size={16} />
            {pendingCount} Pending Review
          </div>
        )}
      </div>

      <div className="page-toolbar">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search internships by title, company, category, skills..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="toolbar-actions">
          <div className="filter-tabs">
            <button
              className={`filter-tab ${filter === "pending" ? "active" : ""}`}
              onClick={() => {
                setFilter("pending");
                setCurrentPage(1);
              }}
            >
              Pending
            </button>
            <button
              className={`filter-tab ${filter === "approved" ? "active" : ""}`}
              onClick={() => {
                setFilter("approved");
                setCurrentPage(1);
              }}
            >
              Approved
            </button>
            <button
              className={`filter-tab ${filter === "rejected" ? "active" : ""}`}
              onClick={() => {
                setFilter("rejected");
                setCurrentPage(1);
              }}
            >
              Rejected
            </button>
            <button
              className={`filter-tab ${filter === "all" ? "active" : ""}`}
              onClick={() => {
                setFilter("all");
                setCurrentPage(1);
              }}
            >
              All
            </button>
          </div>
          {filter !== "pending" && (
            <div className="additional-filters">
              <select 
                className="filter-select"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
              >
                <option value="">All Locations</option>
                <option value="Remote">Remote</option>
                <option value="On-site">On-site</option>
                <option value="Hybrid">Hybrid</option>
              </select>
              <select 
                className="filter-select"
                value={stipendFilter}
                onChange={(e) => setStipendFilter(e.target.value)}
              >
                <option value="">All Stipends</option>
                <option value="true">Paid</option>
                <option value="false">Unpaid</option>
              </select>
            </div>
          )}
        </div>
      </div>

      <div className="internships-grid">
        {isLoading ? (
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading internships...</p>
          </div>
        ) : dataSource.length === 0 ? (
          <div className="empty-state">
            <Briefcase size={48} />
            <h3>No internships found</h3>
            <p>There are currently no internships matching your criteria.</p>
          </div>
        ) : (
          dataSource.map((internship: any) => (
            <div key={internship._id} className="internship-card">
              <div className="internship-header">
                <div className="company-info">
                  {internship.company?.companyName && (
                    <span className="company-name">{internship.company.companyName}</span>
                  )}
                  <h3>{internship.title}</h3>
                </div>
                <span className={`status-badge ${internship.status || internship.approval_status?.toLowerCase() || "pending"}`}>
                  {(internship.status || internship.approval_status || "pending")
                    .charAt(0).toUpperCase() + (internship.status || internship.approval_status || "pending").slice(1)}
                </span>
              </div>

              <div className="internship-details">
                <div className="detail-item">
                  <MapPin size={14} />
                  <span>{internship.locationType || internship.location?.location_type || "Remote"} • {internship.location || "Not specified"}</span>
                </div>
                <div className="detail-item">
                  <Briefcase size={14} />
                  <span>{internship.category || internship.category_id?.category_name || "Uncategorized"}</span>
                </div>
                <div className="detail-item">
                  <span className="stipend">
                    {internship.stipend?.isPaid || internship.stipend?.is_paid
                      ? `${internship.stipend?.currency || "INR"} ${internship.stipend?.amount || internship.stipend?.min_amount || 0}/month`
                      : "Unpaid"}
                  </span>
                </div>
              </div>

              <div className="internship-description">
                <p>{internship.description?.substring(0, 150) || "No description available"}...</p>
              </div>

              {(internship.skills || internship.skills_required) && (
                <div className="internship-skills">
                  {(internship.skills || internship.skills_required || [])
                    .slice(0, 3)
                    .map((skill: any, index: number) => (
                    <span key={index} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                  {(internship.skills || internship.skills_required || []).length > 3 && (
                    <span className="skill-more">
                      +{(internship.skills || internship.skills_required || []).length - 3} more
                    </span>
                  )}
                </div>
              )}

              <div className="internship-footer">
                <div className="dates">
                  <span>Starts: {new Date(internship.startDate || new Date()).toLocaleDateString()}</span>
                  <span>Apply by: {new Date(internship.applicationDeadline).toLocaleDateString()}</span>
                </div>

                <div className="action-buttons">
                  <button className="action-btn view">
                    <Eye size={14} />
                    View
                  </button>

                  {(internship.status === "pending" || internship.approval_status === "Pending") && (
                    <>
                      <button
                        className="action-btn approve"
                        onClick={() => handleApproveInternship(internship._id)}
                      >
                        <Check size={14} />
                        Approve
                      </button>
                      <button
                        className="action-btn reject"
                        onClick={() => setShowRejectModal(internship._id)}
                      >
                        <X size={14} />
                        Reject
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      {internshipsPagination.totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-btn"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => prev - 1)}
          >
            Previous
          </button>

          <div className="page-numbers">
            {Array.from({ length: Math.min(5, internshipsPagination.totalPages) }, (_, i) => {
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
            disabled={currentPage === internshipsPagination.totalPages}
            onClick={() => setCurrentPage(prev => prev + 1)}
          >
            Next
          </button>
        </div>
      )}

      {/* Reject Modal */}
      {showRejectModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Reject Internship</h3>
              <button
                className="modal-close"
                onClick={() => {
                  setShowRejectModal(null);
                  setRejectReason("");
                }}
              >
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              <p>Please provide a reason for rejecting this internship:</p>
              <textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="Enter rejection reason..."
                rows={4}
              />
            </div>
            <div className="modal-footer">
              <button
                className="btn-cancel"
                onClick={() => {
                  setShowRejectModal(null);
                  setRejectReason("");
                }}
              >
                Cancel
              </button>
              <button
                className="btn-reject"
                onClick={() => handleRejectInternship(showRejectModal, rejectReason)}
              >
                Reject Internship
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminInternships;