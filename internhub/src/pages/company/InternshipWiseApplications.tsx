import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../store';
import { fetchInternshipApplications } from '../../store/companyApplicationSlice';
import { fetchInternshipById } from '../../store/InternshipSlice';
import { useNavigate, useParams } from 'react-router-dom';
import { Search, Eye, Filter, Users, Briefcase, ArrowLeft } from 'lucide-react';
import '../../assets/styles/ApplicationsReceived.scss'; // Reuse list styling

const InternshipWiseApplications: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    
    const { applications, loading, error, total, page, totalPages } = useAppSelector(state => state.companyApplications);
    const { currentInternship } = useAppSelector(state => state.internships);

    const [statusFilter, setStatusFilter] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        if (id) {
            dispatch(fetchInternshipApplications({ internshipId: id, page: 1, limit: 10, status: statusFilter }));
            
            // We also fetch the internship details if it's not already in state
            if (!currentInternship || currentInternship._id !== id) {
                 dispatch(fetchInternshipById(id));
            }
        }
    }, [dispatch, id, statusFilter, currentInternship]);

    const handlePageChange = (newPage: number) => {
        if (newPage >= 1 && newPage <= totalPages && id) {
            dispatch(fetchInternshipApplications({ internshipId: id, page: newPage, limit: 10, status: statusFilter }));
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    const getStatusBadgeClass = (status: string) => {
        switch (status) {
            case 'Applied': return 'status-applied';
            case 'Under Review': return 'status-review';
            case 'Shortlisted': return 'status-shortlisted';
            case 'Interview Scheduled': return 'status-interview';
            case 'Accepted': return 'status-accepted';
            case 'Rejected': return 'status-rejected';
            case 'Withdrawn': return 'status-withdrawn';
            default: return '';
        }
    };

    const filteredApps = applications.filter(app => {
        const studentName = `${app.student_id?.firstName} ${app.student_id?.lastName}`.toLowerCase();
        return studentName.includes(searchTerm.toLowerCase());
    });

    return (
        <div className="applications-received-container">
            <button className="back-btn" onClick={() => navigate('/company/internships')} style={{
                background: 'none', border: 'none', color: '#64748b', fontSize: '0.95rem', cursor: 'pointer',
                padding: 0, marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem'
            }}>
                <ArrowLeft size={20} /> Back to Internships
            </button>

            <div className="header-section">
                <div className="title-area">
                    <h1><Briefcase size={28} /> {currentInternship?.title || 'Internship'} Applications</h1>
                    <p>Manage and review candidates specifically for this posting</p>
                </div>
            </div>

            <div className="metrics-bar">
                <div className="metric">
                    <span>Total Submissions</span>
                    <strong>{total}</strong>
                </div>
                <div className="metric">
                    <span>Current Page</span>
                    <strong>{page} / {totalPages || 1}</strong>
                </div>
            </div>

            <div className="filters-section">
                <div className="search-box">
                    <Search size={20} className="icon" />
                    <input 
                        type="text" 
                        placeholder="Search by candidate name..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                
                <div className="status-filter">
                    <Filter size={20} className="icon" />
                    <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                        <option value="All">All Statuses</option>
                        <option value="Applied">Applied</option>
                        <option value="Under Review">Under Review</option>
                        <option value="Shortlisted">Shortlisted</option>
                        <option value="Interview Scheduled">Interview Scheduled</option>
                        <option value="Accepted">Accepted</option>
                        <option value="Rejected">Rejected</option>
                    </select>
                </div>
            </div>

            <div className="applications-list">
                {loading && applications.length === 0 ? (
                    <div className="loading-state">Loading applications...</div>
                ) : error ? (
                    <div className="error-state">{error}</div>
                ) : filteredApps.length === 0 ? (
                    <div className="empty-state">
                        <Users size={48} />
                        <h3>No applications found</h3>
                        <p>We couldn't find any candidates matching your criteria.</p>
                    </div>
                ) : (
                    <div className="table-responsive">
                        <table className="applications-table">
                            <thead>
                                <tr>
                                    <th>Candidate</th>
                                    <th>Applied On</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredApps.map(app => (
                                    <tr key={app._id}>
                                        <td>
                                            <div className="candidate-info">
                                                <div className="avatar">
                                                    {app.student_id?.firstName?.charAt(0) || 'S'}
                                                    {app.student_id?.lastName?.charAt(0) || ''}
                                                </div>
                                                <div className="details">
                                                    <strong>{app.student_id?.firstName} {app.student_id?.lastName}</strong>
                                                    {app.student_id?.education && app.student_id.education[0] && (
                                                        <span className="college">{app.student_id.education[0].institutionName}</span>
                                                    )}
                                                </div>
                                            </div>
                                        </td>
                                        <td>{formatDate(app.applied_date)}</td>
                                        <td>
                                            <span className={`status-badge ${getStatusBadgeClass(app.status)}`}>
                                                {app.status}
                                            </span>
                                        </td>
                                        <td>
                                            <button 
                                                className="review-btn"
                                                onClick={() => navigate(`/company/applications/${app._id}`, { state: { applicationData: app } })}
                                            >
                                                <Eye size={18} /> Review
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {totalPages > 1 && (
                    <div className="pagination">
                        <button 
                            onClick={() => handlePageChange(page - 1)}
                            disabled={page === 1}
                            className="pagination-btn"
                        >
                            Previous
                        </button>
                        <span className="page-indicator">Page {page} of {totalPages}</span>
                        <button 
                            onClick={() => handlePageChange(page + 1)}
                            disabled={page === totalPages}
                            className="pagination-btn"
                        >
                            Next
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default InternshipWiseApplications;
