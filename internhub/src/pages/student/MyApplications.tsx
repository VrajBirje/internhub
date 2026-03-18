import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../store';
import { fetchStudentApplications } from '../../store/studentApplicationSlice';
import { useNavigate } from 'react-router-dom';
import '../../assets/styles/MyApplications.scss';

const statusColors: Record<string, string> = {
    'Applied': '#3b82f6', // blue
    'Under Review': '#eab308', // yellow
    'Shortlisted': '#f97316', // orange
    'Accepted': '#22c55e', // green
    'Rejected': '#ef4444', // red
    'Withdrawn': '#64748b' // gray
};

const MyApplications: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { applications, loading, error } = useAppSelector(state => state.studentApplications);

    useEffect(() => {
        dispatch(fetchStudentApplications({ page: 1, limit: 50 })); // basic fetch, can add pagination later
    }, [dispatch]);

    return (
        <div className="my-applications-container">
            <div className="applications-header">
                <h1>My Applications</h1>
                <p>Track the status of all your internship applications</p>
            </div>

            <div className="applications-content">
                {loading && <div className="loading-state">Loading applications...</div>}
                {error && <div className="error-state">{error}</div>}

                {!loading && !error && applications.length === 0 && (
                    <div className="empty-state">
                        <h3>No Applications Yet</h3>
                        <p>You haven't applied to any internships. Start browsing to find your next opportunity!</p>
                        <button onClick={() => navigate('/student/internships')} className="browse-btn">
                            Browse Internships
                        </button>
                    </div>
                )}

                {!loading && applications.length > 0 && (
                    <div className="applications-grid">
                        {applications.map(app => (
                            <div key={app._id} className="application-card" onClick={() => navigate(`/student/applications/${app._id}`)}>
                                <div className="card-header">
                                    <div className="company-logo">
                                        {app.internship_id?.company_id?.logoUrl ? (
                                            <img src={app.internship_id.company_id.logoUrl} alt="Company Logo" />
                                        ) : (
                                            <div className="placeholder-logo">{app.internship_id?.company_id?.companyName?.charAt(0) || 'C'}</div>
                                        )}
                                    </div>
                                    <div className="header-info">
                                        <h3>{app.internship_id?.title}</h3>
                                        <p className="company-name">{app.internship_id?.company_id?.companyName}</p>
                                    </div>
                                    <div 
                                        className="status-badge" 
                                        style={{ 
                                            backgroundColor: `${statusColors[app.status] || '#64748b'}15`,
                                            color: statusColors[app.status] || '#64748b'
                                        }}
                                    >
                                        {app.status}
                                    </div>
                                </div>
                                <div className="card-body">
                                    <div className="info-item">
                                        <span className="label">Applied On:</span>
                                        <span className="value">{new Date(app.applied_date).toLocaleDateString()}</span>
                                    </div>
                                </div>
                                <div className="card-footer">
                                    <span className="view-details">View full application →</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyApplications;
