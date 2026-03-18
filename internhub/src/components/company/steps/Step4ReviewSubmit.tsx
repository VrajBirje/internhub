import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../../../store';
import {
  prevStep,
  completeCompanyRegistration,
} from '../../../store/companyRegistrationSlice';
import '../../../assets/styles/studentregister.scss';

const Step4ReviewSubmit: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const {
    personalInfo,
    companyDetails,
    addresses,
    contacts,
    status,
    error
  } = useSelector((state: RootState) => state.companyRegistration);

  const handleBack = () => {
    dispatch(prevStep());
  };

  const handleSubmit = () => {
    dispatch(completeCompanyRegistration());
  };

  if (status === 'succeeded') {
    return (
      <div className="success-state">
        <div className="success-icon">✓</div>
        <h2>Registration Submitted!</h2>
        <p>
          A verification email has been sent to <strong>{personalInfo.email}</strong>.
          Please check your inbox and verify your email to complete the registration.
        </p>
        <div className="verification-notice">
          <p>
            <strong>Important:</strong> You must verify your email within 24 hours to activate your account.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="company-form">
      <h2 className="section-title">
        <span className="step-number">4</span>
        Review & Submit
      </h2>

      <p className="review-description">
        Please review all information before submitting your registration.
      </p>

      <div className="review-section">
        {/* Personal Info Review */}
        <div className="review-item">
          <h4>Account Information</h4>
          <div className="review-content">
            <div className="review-grid">
              <div className="review-field">
                <div className="field-label">Username</div>
                <div className="field-value">{personalInfo.username}</div>
              </div>
              <div className="review-field">
                <div className="field-label">Company Name</div>
                <div className="field-value">{personalInfo.companyName}</div>
              </div>
              <div className="review-field">
                <div className="field-label">Email Address</div>
                <div className="field-value">{personalInfo.email}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Company Details Review */}
        <div className="review-item">
          <h4>Company Details</h4>
          <div className="review-content">
            <div className="review-grid">
              <div className="review-field full-width">
                <div className="field-label">Description</div>
                <div className="field-value">
                  {companyDetails.description}
                </div>
              </div>
              <div className="review-field">
                <div className="field-label">Industry</div>
                <div className="field-value">{companyDetails.industry}</div>
              </div>
              <div className="review-field">
                <div className="field-label">Company Size</div>
                <div className="field-value">{companyDetails.companySize} employees</div>
              </div>
              <div className="review-field">
                <div className="field-label">Website</div>
                <div className="field-value">
                  <a href={companyDetails.websiteUrl} target="_blank" rel="noopener noreferrer">
                    {companyDetails.websiteUrl}
                  </a>
                </div>
              </div>
              <div className="review-field">
                <div className="field-label">Founded Year</div>
                <div className="field-value">{companyDetails.foundedYear || 'Not specified'}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Addresses Review */}
        <div className="review-item">
          <h4>Company Addresses ({addresses.length})</h4>
          <div className="review-content">
            {addresses.map((address, index) => (
              <div key={index} className="address-review-item">
                <div className="address-badges">
                  <span className={`address-type-badge ${address.addressType.toLowerCase()}`}>
                    {address.addressType}
                  </span>
                  {address.isPrimary && (
                    <span className="primary-badge">
                      Primary
                    </span>
                  )}
                </div>
                <div className="address-details">
                  <p><strong>{address.addressLine1}</strong></p>
                  {address.addressLine2 && <p>{address.addressLine2}</p>}
                  <p>{address.city}, {address.state}</p>
                  <p>{address.country} - {address.pincode}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contacts Review */}
        <div className="review-item">
          <h4>Contact Persons ({contacts.length})</h4>
          <div className="review-content">
            <div className="contacts-review-grid">
              {contacts.map((contact, index) => (
                <div key={index} className="contact-review-item">
                  <div className="contact-header">
                    <div className="contact-name">{contact.contactName}</div>
                    {contact.isPrimary && (
                      <span className="primary-badge small">
                        Primary
                      </span>
                    )}
                  </div>
                  {contact.designation && (
                    <div className="contact-designation">{contact.designation}</div>
                  )}
                  <div className="contact-info">
                    <div className="contact-email">{contact.email}</div>
                    <div className="contact-phone">Phone: {contact.phoneNumber}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="company-error-message">
            <p>{error}</p>
          </div>
        )}

        {/* Submit Section */}
        <div className="submit-section">
          <div className="submit-content">
            <h4>Ready to Register?</h4>
            <p>
              By submitting, you agree to our Terms of Service and Privacy Policy.
              After submission, you'll need to verify your email to complete registration.
            </p>
          </div>
          <div className="submit-actions">
            <button
              onClick={handleBack}
              className="company-btn company-btn-outline"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Back
            </button>
            <button
              onClick={handleSubmit}
              disabled={status === 'loading'}
              className={`company-btn company-btn-success ${status === 'loading' ? 'loading' : ''}`}
            >
              {status === 'loading' ? (
                <>
                  <span className="loading-spinner"></span>
                  Processing...
                </>
              ) : (
                <>
                  Submit Registration
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step4ReviewSubmit;