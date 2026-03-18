import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import StudentNavbar from '../components/student/StudentNavbar';
import StudentSidebar from '../components/student/StudentSidebar';
import '../assets/styles/StudentLayout.scss';

const StudentLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="student-layout">
      <StudentNavbar onMenuClick={toggleSidebar} sidebarOpen={sidebarOpen} />

      <div className="student-layout-container">
        <StudentSidebar isOpen={sidebarOpen} onClose={closeSidebar} />

        <main className="student-main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default StudentLayout;
