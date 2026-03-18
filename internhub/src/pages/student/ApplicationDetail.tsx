import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store';
import { fetchStudentApplicationById, withdrawApplication } from '../../store/studentApplicationSlice';
import '../../assets/styles/ApplicationDetail.scss';

const statusColors: Record<string, string> = {
    'Applied': '#3b82f6',
    'Under Review': '#eab308',
    'Shortlisted': '#f97316',
    'Accepted': '#22c55e',
    'Rejected': '#ef4444',
    'Withdrawn': '#64748b'
};

const ApplicationDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    
    const { currentApplication: app, loading, error, withdrawing } = useAppSelector(state => state.studentApplications);
    const [showConfirmWithdraw, setShowConfirmWithdraw] = useState(false);

    useEffect(() => {
        if (id) {
            dispatch(fetchStudentApplicationById(id));
        }
    }, [dispatch, id]);

    const handleWithdraw = async () => {
        if (id) {
            const resultAction = await dispatch(withdrawApplication(id));
            if (withdrawApplication.fulfilled.match(resultAction)) {
                setShowConfirmWithdraw(false);
            }
        }
    };

    if (loading) return <div className="app-detail-loading">Loading application details...</div>;
    if (error) return <div className="app-detail-error">Error: {error}</div>;
    if (!app) return <div className="app-detail-not-found">Application not found</div>;

    const canWithdraw = app.status === 'Applied' || app.status === 'Under Review';

    return (
        <div className="application-detail-container">
            <button className="back-button" onClick={() => navigate('/student/applications')}>
                ← Back to My Applications
            </button>

            <div className="detail-header">
                <div className="header-main">
                    <div className="title-group">
                        <div className="role-company">
                            <h1>{app.internship_id?.title}</h1>
                            <span className="at-symbol">at</span>
                            <h2>{app.internship_id?.company_id?.companyName}</h2>
                        </div>
                        <p className="applied-date">Applied on {new Date(app.applied_date).toLocaleDateString()}</p>
                    </div>
                </div>
                
                <div className="header-status">
                    <div 
                        className="status-badge large" 
                        style={{ 
                            backgroundColor: `${statusColors[app.status] || '#64748b'}15`,
                            color: statusColors[app.status] || '#64748b',
                            border: `1px solid ${statusColors[app.status] || '#64748b'}30`
                        }}
                    >
                        {app.status}
                    </div>

                    {canWithdraw && (
                        <div className="withdraw-container">
                            {!showConfirmWithdraw ? (
                                <button className="withdraw-btn" onClick={() => setShowConfirmWithdraw(true)}>
                                    Withdraw Application
                                </button>
                            ) : (
                                <div className="confirm-withdraw">
                                    <span>Are you sure?</span>
                                    <button className="confirm-btn" disabled={withdrawing} onClick={handleWithdraw}>
                                        {withdrawing ? '...' : 'Yes, withdraw'}
                                    </button>
                                    <button className="cancel-btn" disabled={withdrawing} onClick={() => setShowConfirmWithdraw(false)}>
                                        No
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            <div className="detail-content">
                <section className="app-section summary-section">
                    <h3>Application Summary</h3>
                    
                    <div className="summary-grid">
                        <div className="summary-item">
                            <span className="label">Cover Letter</span>
                            <p className="value cover-letter">{app.cover_letter}</p>
                        </div>
                        <div className="summary-item">
                            <span className="label">Resume</span>
                            <a href={app.resume?.resumeFile} target="_blank" rel="noopener noreferrer" className="resume-link">
                                📄 View Submitted Resume
                            </a>
                        </div>
                    </div>
                </section>

                {app.answers && app.answers.length > 0 && (
                    <section className="app-section answers-section">
                        <h3>Your Answers</h3>
                        <div className="answers-list">
                            {app.answers.map(ans => (
                                <div key={ans._id || ans.question_id} className="answer-item">
                                    <p className="question">{ans.question_text}</p>
                                    <div className="answer">
                                        {ans.question_type === 'file' ? (
                                            <a href={ans.file_url} target="_blank" rel="noopener noreferrer">
                                                📎 {ans.file_name || 'View File'}
                                            </a>
                                        ) : ans.question_type === 'checkbox' || ans.question_type === 'multiple_choice' ? (
                                            <ul className="selected-options">
                                                {ans.selected_options?.map(opt => <li key={opt}>{opt}</li>)}
                                            </ul>
                                        ) : (
                                            <p>{ans.answer_text}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

export default ApplicationDetail;
