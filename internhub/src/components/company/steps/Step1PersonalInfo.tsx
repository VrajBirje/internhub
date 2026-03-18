import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../../../store';
import { updatePersonalField, nextStep } from '../../../store/companyRegistrationSlice';
import type { PersonalInfo } from '../../../store/companyRegistrationSlice';
import '../../../assets/styles/studentregister.scss';

const Step1PersonalInfo: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const personalInfo = useSelector(
    (state: RootState) => state.companyRegistration.personalInfo
  );

  const handleChange =
    <K extends keyof PersonalInfo>(field: K) =>
      (e: React.ChangeEvent<HTMLInputElement>) => {
        dispatch(updatePersonalField({ field, value: e.target.value }));
      };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Basic validation
    if (
      personalInfo.username &&
      personalInfo.email &&
      personalInfo.password &&
      personalInfo.confirmPassword &&
      personalInfo.companyName &&
      personalInfo.password === personalInfo.confirmPassword
    ) {
      dispatch(nextStep());
    }
  };

  const isValid = () => {
    return (
      personalInfo.username.trim() !== '' &&
      personalInfo.email.trim() !== '' &&
      personalInfo.password.trim() !== '' &&
      personalInfo.confirmPassword.trim() !== '' &&
      personalInfo.companyName.trim() !== '' &&
      personalInfo.password === personalInfo.confirmPassword
    );
  };

  const hasPasswordError = personalInfo.confirmPassword && 
    personalInfo.password !== personalInfo.confirmPassword;

  return (
    <form onSubmit={handleSubmit} className="company-form">
      <h2 className="section-title">
        <span className="step-number">1</span>
        Company Account Information
      </h2>

      <div className="company-grid-2">
        <div className="company-field">
          <label htmlFor="username" className="required">
            Username
          </label>
          <input
            type="text"
            id="username"
            value={personalInfo.username}
            onChange={handleChange('username')}
            placeholder="techcorp_official"
            required
          />
          <span className="company-hint">Will be used for login</span>
        </div>

        <div className="company-field">
          <label htmlFor="companyName" className="required">
            Company Name
          </label>
          <input
            type="text"
            id="companyName"
            value={personalInfo.companyName}
            onChange={handleChange('companyName')}
            placeholder="Tech Corporation Pvt. Ltd."
            required
          />
        </div>
      </div>

      <div className="company-field">
        <label htmlFor="email" className="required">
          Email Address
        </label>
        <input
          type="email"
          id="email"
          value={personalInfo.email}
          onChange={handleChange('email')}
          placeholder="info@company.com"
          required
        />
        <span className="company-hint">Verification email will be sent to this address</span>
      </div>

      <div className="company-grid-2">
        <div className="company-field">
          <label htmlFor="password" className="required">
            Password
          </label>
          <input
            type="password"
            id="password"
            value={personalInfo.password}
            onChange={handleChange('password')}
            placeholder="••••••••"
            required
            minLength={6}
          />
          <span className="company-hint">Minimum 6 characters</span>
        </div>

        <div className={`company-field ${hasPasswordError ? 'validation-error' : ''}`}>
          <label htmlFor="confirmPassword" className="required">
            Confirm Password
          </label>
          <input
            type="password"
            id="confirmPassword"
            value={personalInfo.confirmPassword}
            onChange={handleChange('confirmPassword')}
            placeholder="••••••••"
            required
          />
          {hasPasswordError && (
            <span className="company-error">Passwords do not match</span>
          )}
        </div>
      </div>

      <div className="company-actions">
        <button
          type="submit"
          className={`company-btn company-btn-primary ${!isValid() ? 'disabled' : ''}`}
          disabled={!isValid()}
        >
          Continue
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </form>
  );
};

export default Step1PersonalInfo;