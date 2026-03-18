// pages/company/CompanyInternships.tsx - Updated
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Briefcase, Plus, Search, Edit, Trash2, Eye, MoreVertical, Calendar, MapPin, Users, IndianRupee, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../store";
import { fetchCompanyInternships, toggleInternshipStatus, deleteInternship, setPage } from "../../store/InternshipSlice";
import CreateInternshipModal from "../../components/company/modals/CreateInternshipModal";
import DeleteConfirmationModal from "../../components/company/modals/DeleteConfirmationModal";
import "../../assets/styles/CompanyInternships.scss";

const CompanyInternships: React.FC = () => {
  const dispatch = useAppDispatch();
  const { internships, loading, error, total, page, totalPages } = useAppSelector((state: any) => state.internships);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [internshipToDelete, setInternshipToDelete] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [expandedInternship, setExpandedInternship] = useState<string | null>(null);

  useEffect(() => {
    dispatch(fetchCompanyInternships({ page: 1, limit: 10 }));
  }, [dispatch]);

  const handleStatusToggle = async (id: string, currentStatus: boolean) => {
    await dispatch(toggleInternshipStatus({ id, isActive: !currentStatus }));
  };

  const handleDeleteClick = (id: string) => {
    setInternshipToDelete(id);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (internshipToDelete) {
      await dispatch(deleteInternship(internshipToDelete));
      setIsDeleteModalOpen(false);
      setInternshipToDelete(null);
    }
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      dispatch(setPage(newPage));
      dispatch(fetchCompanyInternships({ page: newPage, limit: 10 }));
    }
  };

  const filteredInternships = internships.filter((internship: any) => {
    const matchesSearch = internship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         internship.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || 
                         (statusFilter === "active" && internship.is_active) ||
                         (statusFilter === "inactive" && !internship.is_active) ||
                         (statusFilter === "pending" && internship.approval_status === "Pending") ||
                         (statusFilter === "approved" && internship.approval_status === "Approved");
    const matchesCategory = categoryFilter === "all" || 
                           internship.category_id._id === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const getStatusBadge = (status: string, isActive: boolean) => {
    if (!isActive) {
      return (
        <span className="status-badge inactive">
          <XCircle size={12} />
          Inactive
        </span>
      );
    }
    
    switch (status) {
      case "Approved":
        return (
          <span className="status-badge approved">
            <CheckCircle size={12} />
            Approved
          </span>
        );
      case "Pending":
        return (
          <span className="status-badge pending">
            <Clock size={12} />
            Pending
          </span>
        );
      case "Rejected":
        return (
          <span className="status-badge rejected">
            <XCircle size={12} />
            Rejected
          </span>
        );
      default:
        return null;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  if (loading && internships.length === 0) {
    return (
      <div className="company-internships">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading internships...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="company-internships">
      <div className="internships-header">
        <div className="header-content">
          <h1>
            <Briefcase size={24} />
            Internships
          </h1>
          <p>Manage your internship postings and applications</p>
        </div>
        <button 
          onClick={() => setIsCreateModalOpen(true)}
          className="post-internship-btn"
        >
          <Plus size={20} />
          Post New Internship
        </button>
      </div>

      {/* Stats Overview */}
      <div className="internship-stats">
        <div className="stat-card">
          <div className="stat-icon total">
            <Briefcase size={20} />
          </div>
          <div className="stat-content">
            <h3>{total}</h3>
            <p>Total Internships</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon active">
            <CheckCircle size={20} />
          </div>
          <div className="stat-content">
            <h3>{internships.filter((i: any) => i.is_active).length}</h3>
            <p>Active</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon applications">
            <Users size={20} />
          </div>
          <div className="stat-content">
            <h3>{internships.reduce((sum: number, i: any) => sum + i.applications_count, 0)}</h3>
            <p>Total Applications</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon views">
            <Eye size={20} />
          </div>
          <div className="stat-content">
            <h3>{internships.reduce((sum: number, i: any) => sum + i.views_count, 0)}</h3>
            <p>Total Views</p>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="internships-toolbar">
        <div className="search-box">
          <Search size={20} />
          <input 
            type="text" 
            placeholder="Search internships..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filters">
          <select 
            className="filter-select" 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="pending">Pending Approval</option>
            <option value="approved">Approved</option>
          </select>
          <select 
            className="filter-select" 
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="all">All Categories</option>
            <option value="68ab271462b44e0102fc6384">Web Development</option>
            <option value="68ab271462b44e0102fc6385">Mobile Development</option>
            <option value="68ab271462b44e0102fc6386">Data Science</option>
          </select>
        </div>
      </div>

      {/* Internships List */}
      <div className="internships-list">
        {error && (
          <div className="error-alert">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        {filteredInternships.length === 0 ? (
          <div className="empty-internships">
            <div className="empty-content">
              <div className="empty-icon">
                <Briefcase size={64} />
              </div>
              <h2>No internships found</h2>
              <p>{searchTerm ? "Try changing your search terms" : "Start posting internships to attract talented candidates"}</p>
              <button 
                onClick={() => setIsCreateModalOpen(true)}
                className="btn-primary"
              >
                <Plus size={20} />
                Post Your First Internship
              </button>
            </div>
          </div>
        ) : (
          <>
            {filteredInternships.map((internship: any) => (
              <div key={internship._id} className="internship-card">
                <div className="internship-card-header">
                  <div className="internship-title-section">
                    <div className="title-and-status">
                      <h3>{internship.title}</h3>
                      {getStatusBadge(internship.approval_status, internship.is_active)}
                    </div>
                    <div className="internship-meta">
                      <span className="meta-item">
                        <Calendar size={14} />
                        Posted {formatDate(internship.createdAt)}
                      </span>
                      <span className="meta-item">
                        <MapPin size={14} />
                        {internship.location.location_type}
                      </span>
                      <span className="meta-item">
                        <Users size={14} />
                        {internship.number_of_openings} openings
                      </span>
                      {internship.stipend.is_paid && (
                        <span className="meta-item stipend">
                          <IndianRupee size={14} />
                          {internship.stipend.min_amount?.toLocaleString()}/month
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="internship-actions">
                    <button 
                      className={`action-btn ${internship.is_active ? 'active' : 'inactive'}`}
                      onClick={() => handleStatusToggle(internship._id, internship.is_active)}
                    >
                      {internship.is_active ? 'Deactivate' : 'Activate'}
                    </button>
                    <Link 
                      to={`/company/internships/${internship._id}`}
                      className="action-btn view"
                    >
                      <Eye size={16} />
                      View
                    </Link>
                    <Link 
                      to={`/company/internships/${internship._id}/edit`}
                      className="action-btn edit"
                    >
                      <Edit size={16} />
                      Edit
                    </Link>
                    <button 
                      className="action-btn delete"
                      onClick={() => handleDeleteClick(internship._id)}
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                    <button 
                      className="more-btn"
                      onClick={() => setExpandedInternship(
                        expandedInternship === internship._id ? null : internship._id
                      )}
                    >
                      <MoreVertical size={20} />
                    </button>
                  </div>
                </div>

                <div className="internship-card-body">
                  <p className="internship-description">
                    {internship.description.length > 200 
                      ? `${internship.description.substring(0, 200)}...`
                      : internship.description
                    }
                  </p>
                  
                  <div className="internship-stats">
                    <div className="stat">
                      <Eye size={16} />
                      <span>{internship.views_count} views</span>
                    </div>
                    <div className="stat">
                      <Users size={16} />
                      <span>{internship.applications_count} applications</span>
                    </div>
                    <div className="stat">
                      <Clock size={16} />
                      <span>Apply by {formatDate(internship.application_deadline)}</span>
                    </div>
                  </div>

                  {expandedInternship === internship._id && (
                    <div className="internship-details">
                      <div className="skills-section">
                        <h4>Skills Required:</h4>
                        <div className="skills-list">
                          {internship.skills_required.map((skill: any, index: number) => (
                            <span key={index} className="skill-tag">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="questions-section">
                        <h4>Application Questions ({internship.questions.length}):</h4>
                        <ul className="questions-list">
                          {internship.questions.map((question: any, index: number) => (
                            <li key={index} className="question-item">
                              <span className="question-text">{question.question_text}</span>
                              <span className="question-type">{question.question_type}</span>
                              {question.is_required && <span className="required-badge">Required</span>}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="pagination">
                <button 
                  onClick={() => handlePageChange(page - 1)}
                  disabled={page === 1}
                  className="pagination-btn"
                >
                  Previous
                </button>
                
                <div className="pagination-numbers">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum;
                    if (totalPages <= 5) {
                      pageNum = i + 1;
                    } else if (page <= 3) {
                      pageNum = i + 1;
                    } else if (page >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = page - 2 + i;
                    }
                    
                    return (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        className={`pagination-number ${page === pageNum ? 'active' : ''}`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>
                
                <button 
                  onClick={() => handlePageChange(page + 1)}
                  disabled={page === totalPages}
                  className="pagination-btn"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Modals */}
      <CreateInternshipModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={() => dispatch(fetchCompanyInternships({ page: 1, limit: 10 }))}
      />

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setInternshipToDelete(null);
        }}
        onConfirm={handleDeleteConfirm}
        title="Delete Internship"
        message="Are you sure you want to delete this internship? This action cannot be undone."
      />
    </div>
  );
};

export default CompanyInternships;