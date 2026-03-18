import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../store';
import {
  fetchResumes,
  uploadResume,
  setDefaultResume,
  deleteResume,
} from '../../store/studentDashboardSlice';
import { Button } from '../../components/common';
import '../../assets/styles/ResumeManagement.scss';

const ResumeManagement: React.FC = () => {
  const dispatch = useAppDispatch();
  const { profile, status, error } = useAppSelector((state) => state.studentDashboard);
  const [uploadUrl, setUploadUrl] = useState('');

  useEffect(() => {
    if (!profile?.resumes) {
      dispatch(fetchResumes());
    }
  }, [dispatch, profile?.resumes]);

  const handleUpload = async () => {
    if (!uploadUrl.trim()) return;
    try {
      await dispatch(uploadResume({ url: uploadUrl })).unwrap();
      setUploadUrl('');
    } catch (err) {
      console.error('Failed to upload resume:', err);
    }
  };

  const handleSetDefault = async (id: string) => {
    try {
      await dispatch(setDefaultResume(id)).unwrap();
      // Refetch to update default status
      dispatch(fetchResumes());
    } catch (err) {
      console.error('Failed to set default resume:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this resume?')) {
      try {
        await dispatch(deleteResume(id)).unwrap();
      } catch (err) {
        console.error('Failed to delete resume:', err);
      }
    }
  };

  if (status === 'loading') return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  const resumes = profile?.resumes || [];

  return (
    <div className="resume-management">
      <h2>Resume Management</h2>

      <div className="upload-section">
        <input
          type="url"
          value={uploadUrl}
          onChange={(e) => setUploadUrl(e.target.value)}
          placeholder="Enter resume URL"
        />
        <Button onClick={handleUpload}>Upload Resume</Button>
      </div>

      <div className="resumes-list">
        {resumes.map((resume) => (
          <div key={resume._id} className="resume-item">
            <div className="resume-info">
              <p>Uploaded: {new Date(resume.uploadDate).toLocaleDateString()}</p>
              <p>Default: {resume.isDefault ? 'Yes' : 'No'}</p>
            </div>
            <div className="resume-actions">
              <a href={resume.resumeFile} target="_blank" rel="noopener noreferrer">View Resume</a>
              {!resume.isDefault && (
                <Button onClick={() => handleSetDefault(resume._id)}>Set as Default</Button>
              )}
              <Button onClick={() => handleDelete(resume._id)} variant="outline">Delete</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResumeManagement;
