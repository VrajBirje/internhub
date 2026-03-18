// pages/admin/AdminVerification.tsx
import React, { useEffect, useState } from "react";
import { useAppSelector, useAppDispatch } from "../../store";
import { 
  fetchPendingCompanies, 
  verifyCompany, 
  rejectCompany,
  fetchCompanyById 
} from "../../store/adminSlice";
import { Shield, Building, Mail, Phone, MapPin, Check, X, Eye, Clock } from "lucide-react";
import "../../assets/styles/AdminVerification.scss";

const AdminVerification: React.FC = () => {
  const dispatch = useAppDispatch();
  const { pendingCompanies, pendingCompaniesLoading } = useAppSelector((state) => state.admin);
  
  const [selectedCompany, setSelectedCompany] = useState<any>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [showRejectModal, setShowRejectModal] = useState<string | null>(null);

  useEffect(() => {
    dispatch(fetchPendingCompanies({ page: 1, limit: 20 }));
  }, [dispatch]);

  const handleViewDetails = async (companyId: string) => {
    const result = await dispatch(fetchCompanyById(companyId));
    if (result.payload) {
      setSelectedCompany(result.payload);
      setShowDetailsModal(true);
    }
  };

  const handleVerifyCompany = async (companyId: string) => {
    if (window.confirm("Are you sure you want to verify this company?")) {
      await dispatch(verifyCompany(companyId));
    }
  };

  const handleRejectCompany = async (companyId: string, reason: string) => {
    if (reason.trim() === "") {
      alert("Please provide a rejection reason");
      return;
    }
    
    await dispatch(rejectCompany(companyId));
    setShowRejectModal(null);
    setRejectReason("");
  };

  const getTimeSince = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  return (
    <div className="admin-verification">
      <div className="page-header">
        <div className="header-content">
          <h1>
            <Shield size={24} />
            Company Verification
          </h1>
          <p>Review and verify pending company registrations</p>
        </div>
        <div className="header-stats">
          <div className="stat-card">
            <span className="stat-value">{pendingCompanies.length}</span>
            <span className="stat-label">Pending</span>
          </div>
        </div>
      </div>

      {pendingCompaniesLoading ? (
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading pending companies...</p>
        </div>
      ) : pendingCompanies.length === 0 ? (
        <div className="empty-state">
          <Shield size={64} />
          <h2>No pending verifications</h2>
          <p>All companies have been verified</p>
        </div>
      ) : (
        <>
          <div className="verification-grid">
            {pendingCompanies.map((company) => (
              <div key={company._id} className="verification-card">
                <div className="card-header">
                  <div className="company-basic">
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
                      <h3>{company.companyName}</h3>
                      <div className="company-meta">
                        <span className="industry">{company.industry}</span>
                        <span className="size">{company.companySize}</span>
                      </div>
                    </div>
                  </div>
                  <span className="status-badge pending">
                    <Clock size={12} />
                    Pending
                  </span>
                </div>
                
                <div className="card-body">
                  <div className="contact-info">
                    <div className="contact-item">
                      <Mail size={14} />
                      <span>{company.user.email}</span>
                    </div>
                    {company.contacts.length > 0 && (
                      <div className="contact-item">
                        <Phone size={14} />
                        <span>{company.contacts[0].phoneNumber}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="company-description">
                    <p>{company.description?.substring(0, 100)}...</p>
                  </div>
                  
                  {company.addresses.length > 0 && (
                    <div className="company-address">
                      <MapPin size={14} />
                      <span>
                        {company.addresses[0].city}, {company.addresses[0].state}
                      </span>
                    </div>
                  )}
                  
                  <div className="submission-info">
                    <span>Submitted: {getTimeSince(company.createdAt)}</span>
                    <span>Profile: {company.profileCompletion}% complete</span>
                  </div>
                </div>
                
                <div className="card-footer">
                  <button 
                    className="action-btn view"
                    onClick={() => handleViewDetails(company._id)}
                  >
                    <Eye size={14} />
                    View Details
                  </button>
                  <button 
                    className="action-btn verify"
                    onClick={() => handleVerifyCompany(company._id)}
                  >
                    <Check size={14} />
                    Verify
                  </button>
                  <button 
                    className="action-btn reject"
                    onClick={() => setShowRejectModal(company._id)}
                  >
                    <X size={14} />
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Company Details Modal */}
      {showDetailsModal && selectedCompany && (
        <div className="modal-overlay">
          <div className="modal-content large">
            <div className="modal-header">
              <h3>Company Details</h3>
              <button 
                className="modal-close"
                onClick={() => setShowDetailsModal(false)}
              >
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              <div className="company-details">
                <div className="detail-section">
                  <h4>Basic Information</h4>
                  <div className="detail-grid">
                    <div className="detail-item">
                      <strong>Company Name:</strong>
                      <span>{selectedCompany.companyName}</span>
                    </div>
                    <div className="detail-item">
                      <strong>Industry:</strong>
                      <span>{selectedCompany.industry}</span>
                    </div>
                    <div className="detail-item">
                      <strong>Founded:</strong>
                      <span>{selectedCompany.foundedYear}</span>
                    </div>
                    <div className="detail-item">
                      <strong>Company Size:</strong>
                      <span>{selectedCompany.companySize}</span>
                    </div>
                    <div className="detail-item">
                      <strong>Website:</strong>
                      <a href={selectedCompany.websiteUrl} target="_blank" rel="noopener noreferrer">
                        {selectedCompany.websiteUrl}
                      </a>
                    </div>
                  </div>
                </div>
                
                <div className="detail-section">
                  <h4>Description</h4>
                  <p>{selectedCompany.description}</p>
                </div>
                
                {selectedCompany.addresses.length > 0 && (
                  <div className="detail-section">
                    <h4>Addresses</h4>
                    <div className="addresses-list">
                      {selectedCompany.addresses.map((address: any, index: number) => (
                        <div key={address._id} className="address-item">
                          <h5>{address.addressType} {address.isPrimary && "(Primary)"}</h5>
                          <p>{address.addressLine1}</p>
                          {address.addressLine2 && <p>{address.addressLine2}</p>}
                          <p>{address.city}, {address.state}, {address.country} - {address.pincode}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {selectedCompany.contacts.length > 0 && (
                  <div className="detail-section">
                    <h4>Contacts</h4>
                    <div className="contacts-list">
                      {selectedCompany.contacts.map((contact: any, index: number) => (
                        <div key={contact._id} className="contact-item">
                          <h5>{contact.contactName} {contact.isPrimary && "(Primary)"}</h5>
                          <p>{contact.designation}</p>
                          <div className="contact-details">
                            <span>
                              <Mail size={12} />
                              {contact.email}
                            </span>
                            <span>
                              <Phone size={12} />
                              {contact.phoneNumber}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="detail-section">
                  <h4>Registration Information</h4>
                  <div className="detail-grid">
                    <div className="detail-item">
                      <strong>Registration Date:</strong>
                      <span>{new Date(selectedCompany.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="detail-item">
                      <strong>Profile Completion:</strong>
                      <span>{selectedCompany.profileCompletion}%</span>
                    </div>
                    <div className="detail-item">
                      <strong>Registration Step:</strong>
                      <span>{selectedCompany.registrationStep}/4</span>
                    </div>
                    <div className="detail-item">
                      <strong>User Email:</strong>
                      <span>{selectedCompany.user.email}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button 
                className="btn-cancel"
                onClick={() => setShowDetailsModal(false)}
              >
                Close
              </button>
              <button 
                className="btn-verify"
                onClick={() => {
                  handleVerifyCompany(selectedCompany._id);
                  setShowDetailsModal(false);
                }}
              >
                <Check size={16} />
                Verify Company
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reject Modal */}
      {showRejectModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Reject Company</h3>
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
              <p>Please provide a reason for rejecting this company:</p>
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
                onClick={() => handleRejectCompany(showRejectModal, rejectReason)}
              >
                Reject Company
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminVerification;