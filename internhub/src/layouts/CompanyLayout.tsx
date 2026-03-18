// layouts/CompanyLayout.tsx
import React, { useState } from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";
import CompanyNavbar from "../components/company/CompanyNavbar";
import CompanySidebar from "../components/company/CompanySidebar";
import "../assets/styles/CompanyLayout.scss";

const CompanyLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="company-layout">
      <CompanyNavbar 
        onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        sidebarOpen={sidebarOpen}
      />
      
      <div className="company-layout-container">
        <CompanySidebar 
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        
        <main className="company-main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default CompanyLayout;