// pages/company/InternshipDetailPage.tsx
import React, { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Edit, Trash2, Calendar, MapPin, Users, IndianRupee, Clock, CheckCircle, XCircle, Eye, FileText, Briefcase } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../store";
import { fetchInternshipById, deleteInternship } from "../../store/InternshipSlice";
import DeleteConfirmationModal from "../../components/company/modals/DeleteConfirmationModal";
import "../../assets/styles/InternshipDetailPage.scss";

const InternshipDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { currentInternship: internship, loading, error } = useAppSelector((state) => state.internships);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = React.useState(false);

  useEffect(() => {
    if (id) {
      dispatch(fetchInternshipById(id));
    }
  }, [dispatch, id]);

  const handleDelete = async () => {
    if (id) {
      await dispatch(deleteInternship(id));
      navigate("/company/internships");
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="internship-detail-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading internship details...</p>
        </div>
      </div>
    );
  }

  if (error || !internship) {
    return (
      <div className="internship-detail-page">
        <div className="error-state">
          <XCircle size={48} />
          <h2>Internship not found</h2>
          <p>{error || "The internship you're looking for doesn't exist."}</p>
          <Link to="/company/internships" className="btn-primary">
            <ArrowLeft size={20} />
            Back to Internships
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="internship-detail-page">
      <div className="detail-header">
        <Link to="/company/internships" className="back-link">
          <ArrowLeft size={20} />
          Back to Internships
        </Link>
        
        <div className="header-actions">
          <Link 
            to={`/company/internships/${internship._id}/applications`}
            className="action-btn applications"
          >
            <Users size={16} />
            View Applications ({internship.applications_count})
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
            onClick={() => setIsDeleteModalOpen(true)}
          >
            <Trash2 size={16} />
            Delete
          </button>
        </div>
      </div>

      <div className="internship-detail-card">
        <div className="detail-header-info">
          <div className="title-section">
            <h1>{internship.title}</h1>
            <div className="status-badges">
              <span className={`status-badge ${internship.is_active ? 'active' : 'inactive'}`}>
                {internship.is_active ? 'Active' : 'Inactive'}
              </span>
              <span className={`status-badge approval-${internship.approval_status.toLowerCase()}`}>
                {internship.approval_status}
              </span>
            </div>
          </div>
          
          <div className="meta-grid">
            <div className="meta-item">
              <Briefcase size={16} />
              <div>
                <span className="meta-label">Category</span>
                <span className="meta-value">{internship.category_id.category_name}</span>
              </div>
            </div>
            
            <div className="meta-item">
              <Calendar size={16} />
              <div>
                <span className="meta-label">Duration</span>
                <span className="meta-value">
                  {internship.duration.duration_value} {internship.duration.duration_unit}
                </span>
              </div>
            </div>
            
            <div className="meta-item">
              <MapPin size={16} />
              <div>
                <span className="meta-label">Location</span>
                <span className="meta-value">{internship.location.location_type}</span>
              </div>
            </div>
            
            <div className="meta-item">
              <Users size={16} />
              <div>
                <span className="meta-label">Openings</span>
                <span className="meta-value">{internship.number_of_openings} positions</span>
              </div>
            </div>
            
            {internship.stipend.is_paid && (
              <div className="meta-item">
                <IndianRupee size={16} />
                <div>
                  <span className="meta-label">Stipend</span>
                  <span className="meta-value stipend">
                    ₹{internship.stipend.min_amount?.toLocaleString()}
                    {internship.stipend.max_amount && ` - ₹${internship.stipend.max_amount.toLocaleString()}`}
                    /{internship.stipend.stipend_period?.toLowerCase().replace('per ', '')}
                  </span>
                </div>
              </div>
            )}
            
            <div className="meta-item">
              <Clock size={16} />
              <div>
                <span className="meta-label">Deadline</span>
                <span className="meta-value deadline">
                  {formatDate(internship.application_deadline)}
                </span>
              </div>
            </div>
            
            <div className="meta-item">
              <Eye size={16} />
              <div>
                <span className="meta-label">Views</span>
                <span className="meta-value">{internship.views_count}</span>
              </div>
            </div>
            
            <div className="meta-item">
              <FileText size={16} />
              <div>
                <span className="meta-label">Applications</span>
                <span className="meta-value">{internship.applications_count}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="detail-sections">
          <section className="detail-section">
            <h2>
              <span className="section-icon">📝</span>
              Description
            </h2>
            <div className="section-content">
              <p className="description">{internship.description}</p>
            </div>
          </section>

          <section className="detail-section">
            <h2>
              <span className="section-icon">💼</span>
              Responsibilities
            </h2>
            <div className="section-content">
              <ul className="responsibilities-list">
                {internship.responsibilities.map((responsibility: any, index: number) => (
                  <li key={index}>{responsibility}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="detail-section">
            <h2>
              <span className="section-icon">🛠️</span>
              Skills Required
            </h2>
            <div className="section-content">
              <div className="skills-container">
                {internship.skills_required.map((skill: any, index: number) => (
                  <span key={index} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {internship.perks.length > 0 && (
            <section className="detail-section">
              <h2>
                <span className="section-icon">🎁</span>
                Perks & Benefits
              </h2>
              <div className="section-content">
                <ul className="perks-list">
                  {internship.perks.map((perk: any, index: number) => (
                    <li key={index}>{perk}</li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          <section className="detail-section">
            <h2>
              <span className="section-icon">❓</span>
              Application Questions
            </h2>
            <div className="section-content">
              <div className="questions-container">
                {internship.questions.map((question : any, index: number) => (
                  <div key={index} className="question-card">
                    <div className="question-header">
                      <h4>{question.question_text}</h4>
                      <div className="question-meta">
                        <span className="question-type">{question.question_type}</span>
                        {question.is_required && (
                          <span className="required-badge">Required</span>
                        )}
                      </div>
                    </div>
                    {question.options && question.options.length > 0 && (
                      <div className="question-options">
                        <p className="options-label">Options:</p>
                        <div className="options-list">
                          {question.options.map((option: any, optIndex: number) => (
                            <span key={optIndex} className="option-tag">
                              {option}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="detail-section">
            <h2>
              <span className="section-icon">📊</span>
              Performance Metrics
            </h2>
            <div className="section-content">
              <div className="metrics-grid">
                <div className="metric-card">
                  <div className="metric-value">{internship.views_count}</div>
                  <div className="metric-label">Total Views</div>
                </div>
                <div className="metric-card">
                  <div className="metric-value">{internship.applications_count}</div>
                  <div className="metric-label">Applications</div>
                </div>
                <div className="metric-card">
                  <div className="metric-value">
                    {internship.number_of_openings > 0 
                      ? ((internship.applications_count / internship.number_of_openings) * 100).toFixed(1)
                      : 0
                    }%
                  </div>
                  <div className="metric-label">Application Rate</div>
                </div>
                <div className="metric-card">
                  <div className="metric-value">
                    {Math.ceil(
                      (new Date(internship.application_deadline).getTime() - Date.now()) / 
                      (1000 * 60 * 60 * 24)
                    )}
                  </div>
                  <div className="metric-label">Days Left</div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDelete}
        title="Delete Internship"
        message="Are you sure you want to delete this internship? All applications and data will be permanently removed."
      />
    </div>
  );
};

export default InternshipDetailPage;