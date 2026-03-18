// pages/admin/AdminSettings.tsx
import React, { useState } from "react";
import { 
  Settings, 
  Save, 
  Bell, 
  Shield, 
  Mail, 
  Users, 
  Globe,
  Database,
  Key
} from "lucide-react";
import "../../assets/styles/AdminSettings.scss";

const AdminSettings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"general" | "security" | "notifications" | "email" | "system">("general");
  
  // General Settings
  const [generalSettings, setGeneralSettings] = useState({
    siteName: "InternHub",
    siteDescription: "Internship Management Platform",
    siteUrl: "https://internhub.example.com",
    contactEmail: "admin@internhub.example.com",
    maintenanceMode: false,
    allowRegistrations: true
  });

  // Security Settings
  const [securitySettings, setSecuritySettings] = useState({
    requireEmailVerification: true,
    requireCompanyVerification: true,
    requireInternshipApproval: true,
    sessionTimeout: 60, // minutes
    maxLoginAttempts: 5,
    passwordMinLength: 8,
    enableTwoFactor: false
  });

  // Notification Settings
  const [notificationSettings, setNotificationSettings] = useState({
    newRegistration: true,
    newInternship: true,
    internshipApproval: true,
    companyVerification: true,
    dailySummary: false,
    weeklyReport: true
  });

  // Email Settings
  const [emailSettings, setEmailSettings] = useState({
    smtpHost: "smtp.gmail.com",
    smtpPort: 587,
    smtpUsername: "",
    smtpPassword: "",
    senderName: "InternHub",
    senderEmail: "noreply@internhub.example.com"
  });

  const handleSaveSettings = () => {
    alert("Settings saved successfully!");
  };

  const handleTestEmail = () => {
    alert("Test email sent!");
  };

  return (
    <div className="admin-settings">
      <div className="page-header">
        <div className="header-content">
          <h1>
            <Settings size={24} />
            System Settings
          </h1>
          <p>Configure system settings and preferences</p>
        </div>
        <button className="save-btn" onClick={handleSaveSettings}>
          <Save size={16} />
          Save Changes
        </button>
      </div>

      <div className="settings-container">
        {/* Sidebar */}
        <div className="settings-sidebar">
          <button 
            className={`sidebar-item ${activeTab === "general" ? "active" : ""}`}
            onClick={() => setActiveTab("general")}
          >
            <Globe size={18} />
            General
          </button>
          <button 
            className={`sidebar-item ${activeTab === "security" ? "active" : ""}`}
            onClick={() => setActiveTab("security")}
          >
            <Shield size={18} />
            Security
          </button>
          <button 
            className={`sidebar-item ${activeTab === "notifications" ? "active" : ""}`}
            onClick={() => setActiveTab("notifications")}
          >
            <Bell size={18} />
            Notifications
          </button>
          <button 
            className={`sidebar-item ${activeTab === "email" ? "active" : ""}`}
            onClick={() => setActiveTab("email")}
          >
            <Mail size={18} />
            Email
          </button>
          <button 
            className={`sidebar-item ${activeTab === "system" ? "active" : ""}`}
            onClick={() => setActiveTab("system")}
          >
            <Database size={18} />
            System
          </button>
        </div>

        {/* Content */}
        <div className="settings-content">
          {activeTab === "general" && (
            <div className="settings-section">
              <h2>
                <Globe size={20} />
                General Settings
              </h2>
              <div className="settings-form">
                <div className="form-group">
                  <label>Site Name</label>
                  <input
                    type="text"
                    value={generalSettings.siteName}
                    onChange={(e) => setGeneralSettings(prev => ({ ...prev, siteName: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label>Site Description</label>
                  <textarea
                    value={generalSettings.siteDescription}
                    onChange={(e) => setGeneralSettings(prev => ({ ...prev, siteDescription: e.target.value }))}
                    rows={3}
                  />
                </div>
                <div className="form-group">
                  <label>Site URL</label>
                  <input
                    type="url"
                    value={generalSettings.siteUrl}
                    onChange={(e) => setGeneralSettings(prev => ({ ...prev, siteUrl: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label>Contact Email</label>
                  <input
                    type="email"
                    value={generalSettings.contactEmail}
                    onChange={(e) => setGeneralSettings(prev => ({ ...prev, contactEmail: e.target.value }))}
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={generalSettings.maintenanceMode}
                        onChange={(e) => setGeneralSettings(prev => ({ ...prev, maintenanceMode: e.target.checked }))}
                      />
                      <span>Enable Maintenance Mode</span>
                    </label>
                  </div>
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={generalSettings.allowRegistrations}
                        onChange={(e) => setGeneralSettings(prev => ({ ...prev, allowRegistrations: e.target.checked }))}
                      />
                      <span>Allow New Registrations</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "security" && (
            <div className="settings-section">
              <h2>
                <Shield size={20} />
                Security Settings
              </h2>
              <div className="settings-form">
                <div className="form-row">
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={securitySettings.requireEmailVerification}
                        onChange={(e) => setSecuritySettings(prev => ({ ...prev, requireEmailVerification: e.target.checked }))}
                      />
                      <span>Require Email Verification</span>
                    </label>
                  </div>
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={securitySettings.requireCompanyVerification}
                        onChange={(e) => setSecuritySettings(prev => ({ ...prev, requireCompanyVerification: e.target.checked }))}
                      />
                      <span>Require Company Verification</span>
                    </label>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={securitySettings.requireInternshipApproval}
                        onChange={(e) => setSecuritySettings(prev => ({ ...prev, requireInternshipApproval: e.target.checked }))}
                      />
                      <span>Require Internship Approval</span>
                    </label>
                  </div>
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={securitySettings.enableTwoFactor}
                        onChange={(e) => setSecuritySettings(prev => ({ ...prev, enableTwoFactor: e.target.checked }))}
                      />
                      <span>Enable Two-Factor Authentication</span>
                    </label>
                  </div>
                </div>
                <div className="form-group">
                  <label>Session Timeout (minutes)</label>
                  <input
                    type="number"
                    value={securitySettings.sessionTimeout}
                    onChange={(e) => setSecuritySettings(prev => ({ ...prev, sessionTimeout: parseInt(e.target.value) }))}
                    min={5}
                    max={1440}
                  />
                </div>
                <div className="form-group">
                  <label>Maximum Login Attempts</label>
                  <input
                    type="number"
                    value={securitySettings.maxLoginAttempts}
                    onChange={(e) => setSecuritySettings(prev => ({ ...prev, maxLoginAttempts: parseInt(e.target.value) }))}
                    min={1}
                    max={10}
                  />
                </div>
                <div className="form-group">
                  <label>Minimum Password Length</label>
                  <input
                    type="number"
                    value={securitySettings.passwordMinLength}
                    onChange={(e) => setSecuritySettings(prev => ({ ...prev, passwordMinLength: parseInt(e.target.value) }))}
                    min={6}
                    max={32}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="settings-section">
              <h2>
                <Bell size={20} />
                Notification Settings
              </h2>
              <div className="settings-form">
                <div className="form-row">
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={notificationSettings.newRegistration}
                        onChange={(e) => setNotificationSettings(prev => ({ ...prev, newRegistration: e.target.checked }))}
                      />
                      <span>New User Registration</span>
                    </label>
                  </div>
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={notificationSettings.newInternship}
                        onChange={(e) => setNotificationSettings(prev => ({ ...prev, newInternship: e.target.checked }))}
                      />
                      <span>New Internship Posted</span>
                    </label>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={notificationSettings.internshipApproval}
                        onChange={(e) => setNotificationSettings(prev => ({ ...prev, internshipApproval: e.target.checked }))}
                      />
                      <span>Internship Approval Required</span>
                    </label>
                  </div>
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={notificationSettings.companyVerification}
                        onChange={(e) => setNotificationSettings(prev => ({ ...prev, companyVerification: e.target.checked }))}
                      />
                      <span>Company Verification Required</span>
                    </label>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={notificationSettings.dailySummary}
                        onChange={(e) => setNotificationSettings(prev => ({ ...prev, dailySummary: e.target.checked }))}
                      />
                      <span>Daily Summary Email</span>
                    </label>
                  </div>
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={notificationSettings.weeklyReport}
                        onChange={(e) => setNotificationSettings(prev => ({ ...prev, weeklyReport: e.target.checked }))}
                      />
                      <span>Weekly Analytics Report</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "email" && (
            <div className="settings-section">
              <h2>
                <Mail size={20} />
                Email Settings
              </h2>
              <div className="settings-form">
                <div className="form-group">
                  <label>SMTP Host</label>
                  <input
                    type="text"
                    value={emailSettings.smtpHost}
                    onChange={(e) => setEmailSettings(prev => ({ ...prev, smtpHost: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label>SMTP Port</label>
                  <input
                    type="number"
                    value={emailSettings.smtpPort}
                    onChange={(e) => setEmailSettings(prev => ({ ...prev, smtpPort: parseInt(e.target.value) }))}
                  />
                </div>
                <div className="form-group">
                  <label>SMTP Username</label>
                  <input
                    type="text"
                    value={emailSettings.smtpUsername}
                    onChange={(e) => setEmailSettings(prev => ({ ...prev, smtpUsername: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label>SMTP Password</label>
                  <input
                    type="password"
                    value={emailSettings.smtpPassword}
                    onChange={(e) => setEmailSettings(prev => ({ ...prev, smtpPassword: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label>Sender Name</label>
                  <input
                    type="text"
                    value={emailSettings.senderName}
                    onChange={(e) => setEmailSettings(prev => ({ ...prev, senderName: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label>Sender Email</label>
                  <input
                    type="email"
                    value={emailSettings.senderEmail}
                    onChange={(e) => setEmailSettings(prev => ({ ...prev, senderEmail: e.target.value }))}
                  />
                </div>
                <div className="form-actions">
                  <button className="test-btn" onClick={handleTestEmail}>
                    Test Email Configuration
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "system" && (
            <div className="settings-section">
              <h2>
                <Database size={20} />
                System Information
              </h2>
              <div className="system-info">
                <div className="info-grid">
                  <div className="info-item">
                    <strong>System Version</strong>
                    <span>v2.1.0</span>
                  </div>
                  <div className="info-item">
                    <strong>Last Backup</strong>
                    <span>Today, 02:00 AM</span>
                  </div>
                  <div className="info-item">
                    <strong>Database Size</strong>
                    <span>245 MB</span>
                  </div>
                  <div className="info-item">
                    <strong>Server Uptime</strong>
                    <span>15 days, 6 hours</span>
                  </div>
                  <div className="info-item">
                    <strong>Memory Usage</strong>
                    <span>65%</span>
                  </div>
                  <div className="info-item">
                    <strong>CPU Usage</strong>
                    <span>42%</span>
                  </div>
                </div>
                <div className="system-actions">
                  <button className="action-btn">
                    <Key size={16} />
                    Clear Cache
                  </button>
                  <button className="action-btn">
                    <Database size={16} />
                    Backup Now
                  </button>
                  <button className="action-btn danger">
                    <Settings size={16} />
                    Maintenance Mode
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;