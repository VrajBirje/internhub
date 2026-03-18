import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store';
import { updateApplicationStatus } from '../../store/companyApplicationSlice';
import { FileText, CheckCircle, MessageSquare, ArrowLeft } from 'lucide-react';
import '../../assets/styles/ApplicationReview.scss';

const ApplicationReview: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    
    // We try to grab the application data from route state (passed from listing), 
    // or fallback to finding it in the redux store.
    const { applications, updatingStatus } = useAppSelector(state => state.companyApplications);
    const [app, setApp] = useState<any>(location.state?.applicationData || applications.find(a => a._id === id));

    const [newStatus, setNewStatus] = useState(app?.status || 'Under Review');
    const [notes, setNotes] = useState(app?.notes || '');
    const [showSuccess, setShowSuccess] = useState(false);

    useEffect(() => {
        if (!app && id) {
            const foundApp = applications.find(a => a._id === id);
            if (foundApp) setApp(foundApp);
        }
    }, [id, app, applications]);

    if (!app) {
        return (
            <div className="application-not-found">
                <h2>Application Not Found</h2>
                <button onClick={() => navigate('/company/applications')}>Return to Applications</button>
            </div>
        );
    }

    const { student_id: student, internship_id: internship, answers, resume, cover_letter } = app;

    const handleStatusUpdate = async () => {
        const result = await dispatch(updateApplicationStatus({ id: app._id, status: newStatus, notes }));
        if (updateApplicationStatus.fulfilled.match(result)) {
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 3000);
            setApp({ ...app, status: newStatus, notes }); // local optimistic update
        }
    };

    return (
        <div className="application-review-container">
            <button className="back-btn" onClick={() => navigate(-1)}>
                <ArrowLeft size={20} /> Back to Applications
            </button>

            <div className="review-header">
                <div className="candidate-header-info">
                    <div className="avatar-large">
                        {student.profilePicture ? (
                            <img src={student.profilePicture} alt="Profile" />
                        ) : (
                            <span>{student.firstName?.charAt(0)}{student.lastName?.charAt(0)}</span>
                        )}
                    </div>
                    <div className="info">
                        <h1>{student.firstName} {student.lastName}</h1>
                        <p className="subtitle">Applied for <strong>{internship.title}</strong> on {new Date(app.applied_date).toLocaleDateString()}</p>
                        
                        {student.education && student.education[0] && (
                            <p className="education-info">
                                🎓 {student.education[0].courseName} at {student.education[0].institutionName}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            <div className="review-grid">
                {/* Left Column - Application Content */}
                <div className="content-column">
                    {/* Cover Letter */}
                    {cover_letter && (
                        <div className="review-section">
                            <h2><MessageSquare size={20} /> Cover Letter</h2>
                            <div className="content-box cover-letter-text">
                                {cover_letter}
                            </div>
                        </div>
                    )}

                    {/* Resume */}
                    {resume?.resumeFile && (
                        <div className="review-section">
                            <h2><FileText size={20} /> Resume</h2>
                            <div className="content-box resume-box">
                                <FileText size={40} className="resume-icon" />
                                <div className="resume-details">
                                    <strong>Candidate Resume</strong>
                                    <span>Uploaded on {new Date(resume.uploadDate).toLocaleDateString()}</span>
                                </div>
                                <a href={resume.resumeFile} target="_blank" rel="noopener noreferrer" className="btn-primary">
                                    View Resume
                                </a>
                            </div>
                        </div>
                    )}

                    {/* Questionnaire Answers */}
                    {answers && answers.length > 0 && (
                        <div className="review-section">
                            <h2><CheckCircle size={20} /> Interview Questions</h2>
                            <div className="answers-list">
                                {answers.map((ans: any, idx: number) => (
                                    <div key={ans._id || idx} className="answer-item">
                                        <h4>Q: {ans.question_text}</h4>
                                        <div className="answer-content">
                                            {ans.question_type === 'file' ? (
                                                <a href={ans.file_url} target="_blank" rel="noopener noreferrer">📎 View Attached File ({ans.file_name})</a>
                                            ) : ans.question_type === 'checkbox' || ans.question_type === 'multiple_choice' ? (
                                                <ul className="options-list">
                                                    {ans.selected_options?.map((opt: string) => <li key={opt}>{opt}</li>)}
                                                </ul>
                                            ) : (
                                                <p>{ans.answer_text}</p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Skills Summary */}
                    {student.skills && student.skills.length > 0 && (
                        <div className="review-section">
                            <h2>⚡ Candidate Skills</h2>
                            <div className="skills-tags">
                                {student.skills.map((skill: any) => (
                                    <span key={skill._id} className="skill-tag">
                                        {skill.name} {skill.proficiencyLevel && <small>({skill.proficiencyLevel})</small>}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Right Column - Status Management */}
                <div className="action-column">
                    <div className="status-manager card-box">
                        <h3>Update Application Status</h3>
                        
                        <div className="form-group">
                            <label>Current Status</label>
                            <select 
                                value={newStatus} 
                                onChange={(e) => setNewStatus(e.target.value)}
                                className={`status-select ${newStatus.toLowerCase().replace(' ', '-')}`}
                            >
                                <option value="Applied">Applied</option>
                                <option value="Under Review">Under Review</option>
                                <option value="Shortlisted">Shortlisted</option>
                                <option value="Interview Scheduled">Interview Scheduled</option>
                                <option value="Accepted">Accepted</option>
                                <option value="Rejected">Rejected</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Internal Notes (Optional)</label>
                            <textarea 
                                placeholder="Add private notes for your team (e.g. 'Strong candidate, schedule interview for Tuesday')"
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                rows={4}
                            />
                        </div>

                        <button 
                            className="btn-update-status" 
                            onClick={handleStatusUpdate}
                            disabled={updatingStatus}
                        >
                            {updatingStatus ? 'Updating...' : 'Save Decision'}
                        </button>
                        
                        {showSuccess && <div className="success-msg">Status updated successfully!</div>}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ApplicationReview;
