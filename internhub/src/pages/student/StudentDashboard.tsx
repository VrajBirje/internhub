import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../store';
import { fetchStudentProfile } from '../../store/studentDashboardSlice';
import InternshipCard from '../../components/InternshipCard';
import '../../assets/styles/StudentDashboard.scss';

const StudentDashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const { profile, status, error } = useAppSelector((state) => state.studentDashboard);

  useEffect(() => {
    if (!profile) {
      dispatch(fetchStudentProfile());
    }
  }, [dispatch, profile]);

  if (status === 'loading') return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="student-dashboard">
      <h2>Student Dashboard</h2>
      {profile && (
        <div className="dashboard-summary">
          <h3>Welcome, {profile.firstName} {profile.lastName}!</h3>
          <p>Profile Completion: {profile.profileCompletion}%</p>
          <p>Saved Internships: {profile.savedInternships.length}</p>
        </div>
      )}
      <section>
        <h3>Recommended Internships</h3>
        <InternshipCard />
      </section>
    </div>
  );
};

export default StudentDashboard;
