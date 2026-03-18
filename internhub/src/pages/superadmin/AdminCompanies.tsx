// pages/admin/AdminCompanies.tsx
import React, { useEffect, useState } from "react";
import { useAppSelector, useAppDispatch } from "../../store";
import { 
  fetchCompanies, 
  fetchCompanyById, 
  verifyCompany,
  rejectCompany,
  type Company 
} from "../../store/adminSlice";
import { Building, Search, Filter, Eye, Check, X, Download, Shield, Clock } from "lucide-react";
import "../../assets/styles/AdminCompanies.scss";

const AdminCompanies: React.FC = () => {
  const dispatch = useAppDispatch();
  const { 
    companies, 
    companiesLoading, 
    companiesPagination,
    pendingCompanies 
  } = useAppSelector((state) => state.admin);
  
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [filter, setFilter] = useState<"all" | "verified" | "pending">("all");
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);

  useEffect(() => {
    dispatch(fetchCompanies({ page: currentPage, limit: 10 }));
  }, [dispatch, currentPage]);

  const handleViewCompany = async (companyId: string) => {
    await dispatch(fetchCompanyById(companyId));
    // Navigate to company details or open modal
  };

  const handleVerifyCompany = async (companyId: string) => {
    if (window.confirm("Are you sure you want to verify this company?")) {
      await dispatch(verifyCompany(companyId));
    }
  };

  const handleRejectCompany = async (companyId: string) => {
    if (window.confirm("Are you sure you want to reject this company?")) {
      await dispatch(rejectCompany(companyId));
    }
  };

  const filteredCompanies = companies.filter(company => {
    const matchesSearch = 
      company.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.industry.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.user.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filter === "verified") return matchesSearch && company.isVerified;
    if (filter === "pending") return matchesSearch && !company.isVerified;
    return matchesSearch;
  });

  const pendingCount = pendingCompanies.length;

  return (
    <div className="admin-companies">
      <div className="page-header">
        <div className="header-content">
          <h1>
            <Building size={24} />
            Companies Management
          </h1>
          <p>Manage and verify registered companies</p>
        </div>
        {pendingCount > 0 && (
          <div className="header-badge">
            <Shield size={16} />
            {pendingCount} Pending Verification
          </div>
        )}
      </div>

      <div className="page-toolbar">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search companies by name, industry, email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="toolbar-actions">
          <div className="filter-tabs">
            <button 
              className={`filter-tab ${filter === "all" ? "active" : ""}`}
              onClick={() => setFilter("all")}
            >
              All
            </button>
            <button 
              className={`filter-tab ${filter === "verified" ? "active" : ""}`}
              onClick={() => setFilter("verified")}
            >
              Verified
            </button>
            <button 
              className={`filter-tab ${filter === "pending" ? "active" : ""}`}
              onClick={() => setFilter("pending")}
            >
              Pending
            </button>
          </div>
          <button className="export-btn">
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      <div className="companies-table-container">
        <table className="companies-table">
          <thead>
            <tr>
              <th>Company Name</th>
              <th>Industry</th>
              <th>Contact Email</th>
              <th>Size</th>
              <th>Profile %</th>
              <th>Verification</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {companiesLoading ? (
              <tr>
                <td colSpan={7} className="loading-row">
                  Loading companies...
                </td>
              </tr>
            ) : filteredCompanies.length === 0 ? (
              <tr>
                <td colSpan={7} className="empty-row">
                  No companies found
                </td>
              </tr>
            ) : (
              filteredCompanies.map((company) => (
                <tr key={company._id}>
                  <td>
                    <div className="company-cell">
                      {company.logoUrl ? (
                        <img 
                          src={company.logoUrl} 
                          alt={company.companyName}
                          className="company-logo"
                        />
                      ) : (
                        <div className="company-logo-placeholder">
                          <Building size={20} />
                        </div>
                      )}
                      <div className="company-info">
                        <strong>{company.companyName}</strong>
                        <small>Founded: {company.foundedYear}</small>
                      </div>
                    </div>
                  </td>
                  <td>{company.industry}</td>
                  <td>{company.user.email}</td>
                  <td>
                    <span className="company-size">{company.companySize}</span>
                  </td>
                  <td>
                    <div className="progress-cell">
                      <span>{company.profileCompletion}%</span>
                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{ width: `${company.profileCompletion}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`verification-badge ${company.isVerified ? 'verified' : 'pending'}`}>
                      {company.isVerified ? (
                        <>
                          <Check size={12} />
                          Verified
                        </>
                      ) : (
                        <>
                          <Clock size={12} />
                          Pending
                        </>
                      )}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="action-btn view"
                        onClick={() => handleViewCompany(company._id)}
                      >
                        <Eye size={14} />
                      </button>
                      {!company.isVerified && (
                        <>
                          <button
                            className="action-btn verify"
                            onClick={() => handleVerifyCompany(company._id)}
                          >
                            <Check size={14} />
                          </button>
                          <button
                            className="action-btn reject"
                            onClick={() => handleRejectCompany(company._id)}
                          >
                            <X size={14} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {companiesPagination.totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-btn"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => prev - 1)}
          >
            Previous
          </button>
          
          <div className="page-numbers">
            {Array.from({ length: Math.min(5, companiesPagination.totalPages) }, (_, i) => {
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
            disabled={currentPage === companiesPagination.totalPages}
            onClick={() => setCurrentPage(prev => prev + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default AdminCompanies;