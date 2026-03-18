import React from 'react';
import '../assets/styles/StudentProfileCard.scss';

interface StudentProfileCardProps {
  name: string;
  branch?: string;
  college?: string;
  profileCompletion?: number;
}

const StudentProfileCard: React.FC<StudentProfileCardProps> = ({
  name,
  branch = 'Computer Engineering',
  college = 'Your College',
  profileCompletion = 0
}) => (
  <div className="student-profile-card">
    <h4>{name}</h4>
    <p>{branch} • {college}</p>
    <p>Profile Completion: {profileCompletion}%</p>
  </div>
);

export default StudentProfileCard;
