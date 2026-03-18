import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../store';
import {
  fetchStudentProfile,
  updateStudentProfile,
  fetchEducation,
  addEducation,
  updateEducation,
  deleteEducation,
  type EducationItem,
} from '../../store/studentDashboardSlice';
import StudentProfileCard from '../../components/StudentProfileCard';
import { Button } from '../../components/common';
import '../../assets/styles/ProfileOverview.scss';

const ProfileOverview: React.FC = () => {
  const dispatch = useAppDispatch();
  const { profile, status, error } = useAppSelector((state) => state.studentDashboard);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    alternateEmail: '',
  });
  const [isAddingEdu, setIsAddingEdu] = useState(false);
  const [eduForm, setEduForm] = useState({
    educationType: 'Degree' as const,
    institutionName: '',
    courseName: '',
    startYear: new Date().getFullYear(),
    endYear: new Date().getFullYear(),
    isCurrentlyStudying: false,
    scoreType: 'CGPA' as const,
    scoreValue: '',
    boardOrUniversity: '',
    location: '',
    displayOrder: 0,
  });

  useEffect(() => {
    if (!profile) {
      dispatch(fetchStudentProfile());
      dispatch(fetchEducation());
    }
  }, [dispatch, profile]);

  useEffect(() => {
    if (profile) {
      setEditForm({
        firstName: profile.firstName,
        lastName: profile.lastName,
        phoneNumber: profile.phoneNumber,
        alternateEmail: profile.alternateEmail || '',
      });
    }
  }, [profile]);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = async () => {
    try {
      await dispatch(updateStudentProfile(editForm)).unwrap();
      setIsEditing(false);
    } catch (err) {
      console.error('Failed to update profile:', err);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    if (profile) {
      setEditForm({
        firstName: profile.firstName,
        lastName: profile.lastName,
        phoneNumber: profile.phoneNumber,
        alternateEmail: profile.alternateEmail || '',
      });
    }
  };

  const handleAddEdu = () => {
    setIsAddingEdu(true);
    setEduForm({
      educationType: 'Degree',
      institutionName: '',
      courseName: '',
      startYear: new Date().getFullYear(),
      endYear: new Date().getFullYear(),
      isCurrentlyStudying: false,
      scoreType: 'CGPA',
      scoreValue: '',
      boardOrUniversity: '',
      location: '',
      displayOrder: (profile?.education?.length || 0) + 1,
    });
  };

  const handleSaveEdu = async () => {
    try {
      await dispatch(addEducation(eduForm)).unwrap();
      setIsAddingEdu(false);
    } catch (err) {
      console.error('Failed to add education:', err);
    }
  };

  const handleDeleteEdu = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this education?')) {
      try {
        await dispatch(deleteEducation(id)).unwrap();
      } catch (err) {
        console.error('Failed to delete education:', err);
      }
    }
  };

  const handleCancelEdu = () => {
    setIsAddingEdu(false);
  };

  if (status === 'loading') return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!profile) return <div>No profile data</div>;

  return (
    <div className="profile-overview">
      <h2>Profile Overview</h2>
      <div className="profile-section">
        <h3>Personal Information</h3>
        {isEditing ? (
          <div className="edit-form">
            <input
              type="text"
              value={editForm.firstName}
              onChange={(e) => setEditForm({ ...editForm, firstName: e.target.value })}
              placeholder="First Name"
            />
            <input
              type="text"
              value={editForm.lastName}
              onChange={(e) => setEditForm({ ...editForm, lastName: e.target.value })}
              placeholder="Last Name"
            />
            <input
              type="text"
              value={editForm.phoneNumber}
              onChange={(e) => setEditForm({ ...editForm, phoneNumber: e.target.value })}
              placeholder="Phone Number"
            />
            <input
              type="email"
              value={editForm.alternateEmail}
              onChange={(e) => setEditForm({ ...editForm, alternateEmail: e.target.value })}
              placeholder="Alternate Email"
            />
            <Button onClick={handleSave}>Save</Button>
            <Button onClick={handleCancel} variant="outline">Cancel</Button>
          </div>
        ) : (
          <div className="profile-info">
            <p><strong>Name:</strong> {profile.firstName} {profile.lastName}</p>
            <p><strong>Email:</strong> {profile.user.email}</p>
            <p><strong>Phone:</strong> {profile.phoneNumber}</p>
            <p><strong>Alternate Email:</strong> {profile.alternateEmail || 'N/A'}</p>
            <p><strong>SAP ID:</strong> {profile.sapId}</p>
            <p><strong>LinkedIn:</strong> <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">{profile.linkedin}</a></p>
            <p><strong>GitHub:</strong> <a href={profile.github} target="_blank" rel="noopener noreferrer">{profile.github}</a></p>
            <p><strong>Date of Birth:</strong> {new Date(profile.dateOfBirth).toLocaleDateString()}</p>
            <p><strong>Gender:</strong> {profile.gender}</p>
            <p><strong>Profile Completion:</strong> {profile.profileCompletion}%</p>
            <Button onClick={handleEdit}>Edit Profile</Button>
          </div>
        )}
      </div>

      <div className="education-section">
        <h3>Education <Button onClick={handleAddEdu}>Add Education</Button></h3>
        {isAddingEdu && (
          <div className="edu-form">
            <select value={eduForm.educationType} onChange={(e) => setEduForm({ ...eduForm, educationType: e.target.value as any })}>
              <option value="School">School</option>
              <option value="Junior College">Junior College</option>
              <option value="Diploma">Diploma</option>
              <option value="Degree">Degree</option>
              <option value="Post Graduation">Post Graduation</option>
            </select>
            <input type="text" value={eduForm.institutionName} onChange={(e) => setEduForm({ ...eduForm, institutionName: e.target.value })} placeholder="Institution Name" />
            <input type="text" value={eduForm.courseName} onChange={(e) => setEduForm({ ...eduForm, courseName: e.target.value })} placeholder="Course Name" />
            <input type="number" value={eduForm.startYear} onChange={(e) => setEduForm({ ...eduForm, startYear: parseInt(e.target.value) })} placeholder="Start Year" />
            <input type="number" value={eduForm.endYear} onChange={(e) => setEduForm({ ...eduForm, endYear: parseInt(e.target.value) })} placeholder="End Year" disabled={eduForm.isCurrentlyStudying} />
            <label><input type="checkbox" checked={eduForm.isCurrentlyStudying} onChange={(e) => setEduForm({ ...eduForm, isCurrentlyStudying: e.target.checked })} /> Currently Studying</label>
            <select value={eduForm.scoreType} onChange={(e) => setEduForm({ ...eduForm, scoreType: e.target.value as any })}>
              <option value="Percentage">Percentage</option>
              <option value="CGPA">CGPA</option>
              <option value="Grade">Grade</option>
            </select>
            <input type="text" value={eduForm.scoreValue} onChange={(e) => setEduForm({ ...eduForm, scoreValue: e.target.value })} placeholder="Score Value" />
            <input type="text" value={eduForm.boardOrUniversity} onChange={(e) => setEduForm({ ...eduForm, boardOrUniversity: e.target.value })} placeholder="Board/University" />
            <input type="text" value={eduForm.location} onChange={(e) => setEduForm({ ...eduForm, location: e.target.value })} placeholder="Location" />
            <Button onClick={handleSaveEdu}>Save</Button>
            <Button onClick={handleCancelEdu} variant="outline">Cancel</Button>
          </div>
        )}
        {profile.education.map((edu) => (
          <div key={edu._id} className="education-item">
            <p><strong>{edu.educationType}:</strong> {edu.courseName} at {edu.institutionName}</p>
            <p>Year: {edu.startYear} - {edu.endYear || 'Present'}</p>
            <p>Score: {edu.scoreValue} ({edu.scoreType})</p>
            <Button onClick={() => handleDeleteEdu(edu._id)} variant="outline">Delete</Button>
          </div>
        ))}
      </div>

      <StudentProfileCard name={`${profile.firstName} ${profile.lastName}`} />
    </div>
  );
};

export default ProfileOverview;
