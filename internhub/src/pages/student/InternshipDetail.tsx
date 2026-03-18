import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store';
import { fetchStudentInternshipById } from '../../store/studentInternshipSlice';
import ApplyModal from '../../components/student/ApplyModal';
import '../../assets/styles/InternshipDetail.scss';

const InternshipDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    
    const { currentInternship: internship, loading, error } = useAppSelector(state => state.studentInternships);
    const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

    useEffect(() => {
        if (id) {
            dispatch(fetchStudentInternshipById(id));
        }
    }, [dispatch, id]);

    if (loading) return <div className="detail-loading">Loading internship details...</div>;
    if (error) return <div className="detail-error">Error: {error}</div>;
    if (!internship) return <div className="detail-not-found">Internship not found</div>;

    const calculateStipend = () => {
        if (!internship.stipend?.is_paid) return 'Unpaid';
        return `${internship.stipend.currency || 'INR'} ${internship.stipend.min_amount}${internship.stipend.max_amount ? ` - ${internship.stipend.max_amount}` : ''} / ${internship.stipend.stipend_period || 'Month'}`;
    };

    return (
        <div className="internship-detail-container">
            <button className="back-button" onClick={() => navigate(-1)}>
                ← Back to listings
            </button>

            <div className="detail-header">
                <div className="header-main">
                    <div className="company-logo">
                        {internship.company_id?.logoUrl ? (
                            <img src={internship.company_id.logoUrl} alt={`${internship.company_id.companyName} logo`} />
                        ) : (
                            <div className="placeholder-logo">{internship.company_id?.companyName?.charAt(0) || 'C'}</div>
                        )}
                    </div>
                    <div className="title-group">
                        <h1>{internship.title}</h1>
                        <p className="company-name">{internship.company_id?.companyName}</p>
                    </div>
                </div>
                <div className="header-actions">
                    <button className="apply-btn" onClick={() => setIsApplyModalOpen(true)}>
                        Apply Now
                    </button>
                    <button className="save-btn">Save</button>
                </div>
            </div>

            <div className="detail-grid">
                <div className="main-content">
                    <section className="detail-section">
                        <h2>About the Internship</h2>
                        <p>{internship.description}</p>
                    </section>

                    <section className="detail-section">
                        <h2>Responsibilities</h2>
                        <ul className="list-items">
                            {internship.responsibilities?.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </section>

                    <section className="detail-section">
                        <h2>Skills Required</h2>
                        <div className="skills-container">
                            {internship.skills_required?.map(skill => (
                                <span key={skill} className="skill-tag">{skill}</span>
                            ))}
                        </div>
                    </section>

                    {internship.perks && internship.perks.length > 0 && (
                        <section className="detail-section">
                            <h2>Perks</h2>
                            <ul className="list-items">
                                {internship.perks.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </section>
                    )}
                    
                    {internship.who_can_apply && (
                        <section className="detail-section">
                            <h2>Who Can Apply</h2>
                            <p>{internship.who_can_apply}</p>
                        </section>
                    )}
                </div>

                <div className="side-content">
                    <div className="info-card">
                        <h3>Key Details</h3>
                        
                        <div className="info-row">
                            <span className="icon">📍</span>
                            <div className="info-text">
                                <strong>Location</strong>
                                <span>{internship.location?.location_type || 'Unknown'}</span>
                            </div>
                        </div>

                        <div className="info-row">
                            <span className="icon">💰</span>
                            <div className="info-text">
                                <strong>Stipend</strong>
                                <span>{calculateStipend()}</span>
                            </div>
                        </div>

                        <div className="info-row">
                            <span className="icon">⏳</span>
                            <div className="info-text">
                                <strong>Duration</strong>
                                <span>{internship.duration?.duration_value} {internship.duration?.duration_unit}</span>
                            </div>
                        </div>

                        <div className="info-row">
                            <span className="icon">👥</span>
                            <div className="info-text">
                                <strong>Openings</strong>
                                <span>{internship.number_of_openings}</span>
                            </div>
                        </div>

                        <div className="info-row">
                            <span className="icon">📅</span>
                            <div className="info-text">
                                <strong>Apply By</strong>
                                <span>{new Date(internship.application_deadline).toLocaleDateString()}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {isApplyModalOpen && (
                <ApplyModal 
                    internship={internship} 
                    onClose={() => setIsApplyModalOpen(false)} 
                />
            )}
        </div>
    );
};

export default InternshipDetail;
