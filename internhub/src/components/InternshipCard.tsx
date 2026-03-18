import React from 'react';
import type { Internship } from '../store/InternshipSlice';
import { useNavigate } from 'react-router-dom';
import '../assets/styles/InternshipCard.scss';

interface InternshipCardProps {
    internship: Internship;
}

const InternshipCard: React.FC<InternshipCardProps> = ({ internship }) => {
    const navigate = useNavigate();

    if (!internship) return null;

    const calculateStipend = () => {
        if (!internship.stipend?.is_paid) return 'Unpaid';
        return `${internship.stipend.currency || 'INR'} ${internship.stipend.min_amount}${internship.stipend.max_amount ? ` - ${internship.stipend.max_amount}` : ''} / ${internship.stipend.stipend_period || 'Month'}`;
    };

    return (
        <div className="internship-card" onClick={() => navigate(`/student/internships/${internship._id}`)}>
            <div className="card-header">
                <div className="company-logo">
                    {internship.company_id?.logoUrl ? (
                        <img src={internship.company_id.logoUrl} alt={`${internship.company_id.companyName} logo`} />
                    ) : (
                        <div className="placeholder-logo">{internship.company_id?.companyName?.charAt(0) || 'C'}</div>
                    )}
                </div>
                <div className="header-info">
                    <h3>{internship.title}</h3>
                    <p className="company-name">{internship.company_id?.companyName}</p>
                </div>
            </div>
            <div className="card-body">
                <div className="info-item">
                    <span className="icon">📍</span>
                    <span>{internship.location?.location_type || 'Unknown'}</span>
                </div>
                <div className="info-item">
                    <span className="icon">💰</span>
                    <span>{calculateStipend()}</span>
                </div>
                <div className="info-item">
                    <span className="icon">⏳</span>
                    <span>{internship.duration?.duration_value} {internship.duration?.duration_unit}</span>
                </div>
            </div>
            <div className="card-footer">
                <div className="skills">
                    {internship.skills_required?.slice(0, 3).map(skill => (
                        <span key={skill} className="skill-tag">{skill}</span>
                    ))}
                    {internship.skills_required?.length > 3 && (
                        <span className="skill-tag">+{internship.skills_required.length - 3}</span>
                    )}
                </div>
                <button className="view-details-btn">View Details</button>
            </div>
        </div>
    );
};

export default InternshipCard;
