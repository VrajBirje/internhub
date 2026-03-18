import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import type { RootState, AppDispatch } from '../../store';
import CompanyStepper from '../../components/company/CompanyStepper';
import Step1PersonalInfo from '../../components/company/steps/Step1PersonalInfo';
import Step2CompanyDetails from '../../components/company/steps/Step2CompanyDetails';
import Step3AddressContacts from '../../components/company/steps/Step3AddressContacts';
import Step4ReviewSubmit from '../../components/company/steps/Step4ReviewSubmit';
import CompanyEmailVerificationModal from '../../components/company/EmailVerificationModal';
import { setShowEmailModal } from '../../store/companyRegistrationSlice';
import '../../assets/styles/studentregister.scss';

const steps = ['Account Info', 'Company Details', 'Address & Contacts', 'Review & Submit'];

const CompanyRegistrationPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const {
    step,
    isRegistered,
    isEmailVerified,
    showEmailModal,
    personalInfo
  } = useSelector((state: RootState) => state.companyRegistration);

  useEffect(() => {
    // Check if already registered and verified
    if (isRegistered && isEmailVerified) {
      navigate('/company/dashboard');
      return;
    }
  }, [isRegistered, isEmailVerified, navigate]);

  // Redirect if already registered and verified
  if (isRegistered && isEmailVerified) {
    return (
      <div className="company-registration-root">
        <div className="company-card">
          <div className="success-state">
            <div className="success-icon">✓</div>
            <h2>Registration Complete!</h2>
            <p>
              Your company account has been successfully created and verified.
              You can now log in to access your dashboard.
            </p>
            <button
              className="company-btn company-btn-primary"
              onClick={() => navigate('/company/login')}
            >
              Go to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  const renderStep = () => {
    switch (step) {
      case 1:
        return <Step1PersonalInfo />;
      case 2:
        return <Step2CompanyDetails />;
      case 3:
        return <Step3AddressContacts />;
      case 4:
        return <Step4ReviewSubmit />;
      default:
        return <Step1PersonalInfo />;
    }
  };

  const handleEmailVerificationSuccess = () => {
    navigate('/auth/login');
  };

  const handleCloseEmailModal = () => {
    dispatch(setShowEmailModal(false));
  };

  return (
    <div className="company-registration-root">
      {/* Header */}
      <div className="company-header">
        <div className="company-header-logo">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="3" y1="9" x2="21" y2="9"></line>
            <line x1="9" y1="21" x2="9" y2="9"></line>
          </svg>
        </div>
        <div className="company-header-text">
          <h1>Company Registration</h1>
          <p>Create your company account in just a few steps</p>
        </div>
      </div>

      {/* Stepper */}
      <div className="mb-12">
        <CompanyStepper currentStep={step} steps={steps} />
      </div>

      {/* Step Content */}
      <div className="company-card">
        {renderStep()}
      </div>

      {/* Email Verification Modal */}
      {showEmailModal && personalInfo.email && (
        <CompanyEmailVerificationModal
          email={personalInfo.email}
          isOpen={showEmailModal}
          onClose={handleCloseEmailModal}
          onVerificationSuccess={handleEmailVerificationSuccess}
        />
      )}

      {/* Progress Bar */}
      <div className="mt-8">
        <div className="progress-indicator">
          <div className="progress-header">
            <span className="progress-label">Registration Progress</span>
            <span className="progress-percentage">{((step - 1) / 3 * 100).toFixed(0)}%</span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${((step - 1) / 3) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyRegistrationPage;