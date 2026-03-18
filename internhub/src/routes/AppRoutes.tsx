import React, { lazy } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from '../components/ProtectedRoute'
import AuthProtectedRoute from '../components/AuthProtectedRoute'
import MainLayout from '../layouts/MainLayout'
import AuthLayout from '../layouts/AuthLayout'
import CompanyLayout from '../layouts/CompanyLayout'
import StudentLayout from '../layouts/StudentLayout'
import SuperadminLayout from '../layouts/SuperadminLayout'
import AdminDashboard from '../pages/superadmin/AdminDashboard'
import AdminStudents from '../pages/superadmin/AdminStudents'
import AdminCompanies from '../pages/superadmin/AdminCompanies'
import AdminInternships from '../pages/superadmin/AdminInternships'
import AdminUsers from '../pages/superadmin/AdminUsers'
import AdminVerification from '../pages/superadmin/AdminVerification'
import AdminAnalytics from '../pages/superadmin/AdminAnalytics'
import AdminSettings from '../pages/superadmin/AdminSettings'
import InternshipDetailPage from '../pages/company/InternshipDetailPage'
import EditInternshipPage from '../pages/company/EditInternshipPage'

// Auth (public)
const Login = lazy(() => import('../pages/auth/Login'))
const StudentRegister = lazy(() => import('../pages/auth/StudentRegister'))
const ForgotPassword = lazy(() => import('../pages/auth/ForgotPassword'))
const ResetPassword = lazy(() => import('../pages/auth/ResetPassword'))
const EmailVerification = lazy(() => import('../pages/auth/EmailVerification'))
const CompanyRegisterPage = lazy(() => import('../pages/auth/CompanyRegistrationPage'))

// Student (protected)
const StudentDashboard = lazy(() => import('../pages/student/StudentDashboard'))
const ProfileOverview = lazy(() => import('../pages/student/ProfileOverview'))
const InternshipListings = lazy(() => import('../pages/student/InternshipListings'))
const InternshipDetail = lazy(() => import('../pages/student/InternshipDetail'))
const WorkExperience = lazy(() => import('../pages/student/WorkExperience'))
const SkillsManagement = lazy(() => import('../pages/student/SkillsManagement'))
const ProjectsPortfolio = lazy(() => import('../pages/student/ProjectsPortfolio'))
const ResumeManagement = lazy(() => import('../pages/student/ResumeManagement'))
const SavedInternships = lazy(() => import('../pages/student/SavedInternships'))
const MyApplications = lazy(() => import('../pages/student/MyApplications'))
const ApplicationDetail = lazy(() => import('../pages/student/ApplicationDetail'))

// Company (protected)
const CompanyDashboard = lazy(() => import('../pages/company/CompanyDashboard'))
const CompanyProfile = lazy(() => import('../pages/company/CompanyProfile'))
const CompanyInternships = lazy(() => import('../pages/company/CompanyInternships'))
const ApplicationsReceived = lazy(() => import('../pages/company/ApplicationsReceived'))
const InternshipWiseApplications = lazy(() => import('../pages/company/InternshipWiseApplications'))
const ApplicationReview = lazy(() => import('../pages/company/ApplicationReview'))

// Superadmin (protected)

// Public pages
const HomePage = lazy(() => import('../pages/public/Homepage'))
const About = lazy(() => import('../pages/public/About'))
const NotFound = lazy(() => import('../pages/errors/NotFound404'))

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<About />} />
        <Route path="public/internships" element={<InternshipListings />} />
      </Route>

      {/* Auth routes - blocked if user is already logged in */}
      <Route path="/auth" element={<AuthLayout />}>
        <Route path="login" element={<AuthProtectedRoute><Login /></AuthProtectedRoute>} />
        <Route path="student-register" element={<AuthProtectedRoute><StudentRegister /></AuthProtectedRoute>} />
        <Route path="company-register" element={<AuthProtectedRoute><CompanyRegisterPage /></AuthProtectedRoute>} />
        <Route path="forgot" element={<AuthProtectedRoute><ForgotPassword /></AuthProtectedRoute>} />
        <Route path="reset" element={<AuthProtectedRoute><ResetPassword /></AuthProtectedRoute>} />
        <Route path="verify" element={<AuthProtectedRoute><EmailVerification /></AuthProtectedRoute>} />
      </Route>

      {/* Student routes - protected, requires student role */}
      <Route path="/student" element={<ProtectedRoute requiredRole="student"><StudentLayout /></ProtectedRoute>}>
        <Route index element={<StudentDashboard />} />
        <Route path="profile" element={<ProfileOverview />} />
        <Route path="internships" element={<InternshipListings />} />
        <Route path="internships/:id" element={<InternshipDetail />} />
        <Route path="experience" element={<WorkExperience />} />
        <Route path="skills" element={<SkillsManagement />} />
        <Route path="projects" element={<ProjectsPortfolio />} />
        <Route path="resume" element={<ResumeManagement />} />
        <Route path="saved" element={<SavedInternships />} />
        <Route path="applications" element={<MyApplications />} />
        <Route path="applications/:id" element={<ApplicationDetail />} />
      </Route>

      {/* Company routes - protected, requires employer role */}
      <Route path="/company" element={<ProtectedRoute requiredRole="company"><CompanyLayout /></ProtectedRoute>}>
        <Route index element={<CompanyDashboard />} />
        {/* <Route path="profile" element={<CompanyProfile />} />
        <Route path="internships" element={<CompanyInternships />} />
        <Route path="applications" element={<div>Applications</div>} />
        <Route path="team" element={<div>Team</div>} />
        <Route path="analytics" element={<div>Analytics</div>} />
        <Route path="settings" element={<div>Settings</div>} /> */}
        <Route index element={<CompanyDashboard />} />
            <Route path="profile" element={<CompanyProfile />} />
            <Route path="internships" element={<CompanyInternships />} />
            <Route path="internships/:id" element={<InternshipDetailPage />} />
            <Route path="internships/:id/edit" element={<EditInternshipPage />} />
            <Route path="internships/:id/applications" element={<InternshipWiseApplications />} />
            <Route path="applications" element={<ApplicationsReceived />} />
            <Route path="applications/:id" element={<ApplicationReview />} />
            <Route path="team" element={<div>Team</div>} />
            <Route path="analytics" element={<div>Analytics</div>} />
            <Route path="settings" element={<div>Settings</div>} />
      </Route>

      {/* Superadmin routes - protected, requires superadmin role */}
      <Route path="/admin" element={<ProtectedRoute requiredRole="superadmin"><SuperadminLayout /></ProtectedRoute>}>
        <Route index element={<AdminDashboard />} />
        <Route path="students" element={<AdminStudents />} />
        <Route path="companies" element={<AdminCompanies />} />
        <Route path="internships" element={<AdminInternships />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="verification" element={<AdminVerification />} />
        <Route path="analytics" element={<AdminAnalytics />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>

      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  )
}

export default AppRoutes
