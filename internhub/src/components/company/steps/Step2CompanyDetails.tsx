import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../../../store';
import {
  updateCompanyDetailsField,
  nextStep,
  prevStep,
} from '../../../store/companyRegistrationSlice';
import type { CompanyDetails } from '../../../store/companyRegistrationSlice';
import '../../../assets/styles/studentregister.scss';

const industries = [
  'Information Technology',
  'Finance',
  'Healthcare',
  'Manufacturing',
  'Retail',
  'Education',
  'Real Estate',
  'Hospitality',
  'Automotive',
  'Construction',
  'Media & Entertainment',
  'Telecommunications',
  'Transportation',
  'Energy',
  'Agriculture',
  'Pharmaceuticals',
  'Biotechnology',
  'E-commerce',
  'Consulting',
  'Other'
];

const companySizeOptions = [
  '1-10',
  '11-50',
  '51-200',
  '201-500',
  '501-1000',
  '1001-5000',
  '5001-10000',
  '10000+'
] as const;

const Step2CompanyDetails: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const companyDetails = useSelector(
    (state: RootState) => (state as any).companyRegistration.companyDetails
  );

  const handleChange =
    <K extends keyof CompanyDetails>(field: K) =>
      (
        e: React.ChangeEvent<
          HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
      ) => {
        dispatch(updateCompanyDetailsField({ field, value: e.target.value }));
      };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (companyDetails.description && companyDetails.industry && companyDetails.websiteUrl) {
      dispatch(nextStep());
    }
  };

  const handleBack = () => {
    dispatch(prevStep());
  };

  const currentYear = new Date().getFullYear();
  const yearOptions = Array.from({ length: 100 }, (_, i) => currentYear - i);

  const isValid = () => {
    return (
      companyDetails.description.trim() !== '' &&
      companyDetails.industry.trim() !== '' &&
      companyDetails.websiteUrl.trim() !== ''
    );
  };

  return (
    <form onSubmit={handleSubmit} className="company-form">
      <h2 className="section-title">
        <span className="step-number">2</span>
        Company Details
      </h2>

      <div className="company-field">
        <label htmlFor="description" className="required">
          Company Description
        </label>
        <textarea
          id="description"
          value={companyDetails.description}
          onChange={handleChange('description')}
          placeholder="Describe your company's mission, vision, and core business..."
          required
        />
        <span className="company-hint">Brief overview of your company (min. 50 characters)</span>
      </div>

      <div className="company-grid-2">
        <div className="company-field">
          <label htmlFor="industry" className="required">
            Industry
          </label>
          <div className="company-select-wrapper">
            <select
              id="industry"
              value={companyDetails.industry}
              onChange={handleChange('industry')}
              required
            >
              <option value="">Select Industry</option>
              {industries.map((industry) => (
                <option key={industry} value={industry}>
                  {industry}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="company-field">
          <label htmlFor="companySize" className="required">
            Company Size
          </label>
          <div className="company-select-wrapper">
            <select
              id="companySize"
              value={companyDetails.companySize}
              onChange={handleChange('companySize')}
              required
            >
              {companySizeOptions.map((size) => (
                <option key={size} value={size}>
                  {size} employees
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="company-grid-2">
        <div className="company-field">
          <label htmlFor="websiteUrl" className="required">
            Website URL
          </label>
          <input
            type="url"
            id="websiteUrl"
            value={companyDetails.websiteUrl}
            onChange={handleChange('websiteUrl')}
            placeholder="https://yourcompany.com"
            required
          />
        </div>

        <div className="company-field">
          <label htmlFor="foundedYear">
            Founded Year
          </label>
          <div className="company-select-wrapper">
            <select
              id="foundedYear"
              value={companyDetails.foundedYear}
              onChange={handleChange('foundedYear')}
            >
              <option value="">Select Year</option>
              {yearOptions.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="company-field">
        <label htmlFor="logoUrl">
          Logo URL (Optional)
        </label>
        <input
          type="url"
          id="logoUrl"
          value={companyDetails.logoUrl}
          onChange={handleChange('logoUrl')}
          placeholder="https://yourcompany.com/logo.png"
        />
        {companyDetails.logoUrl && (
          <div className="logo-preview">
            <div className="logo-image">
              <img
                src={companyDetails.logoUrl}
                alt="Logo preview"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const parent = e.currentTarget.parentElement;
                  if (parent) {
                    const placeholder = document.createElement('div');
                    placeholder.className = 'logo-placeholder';
                    placeholder.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><path d="M21 15l-5-5L5 21"></path></svg>';
                    parent.appendChild(placeholder);
                  }
                }}
              />
            </div>
            <div className="logo-info">
              <p>Logo Preview</p>
              <div className="logo-url">{companyDetails.logoUrl}</div>
            </div>
          </div>
        )}
      </div>

      <div className="company-actions">
        <button
          type="button"
          className="company-btn company-btn-outline"
          onClick={handleBack}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back
        </button>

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

export default Step2CompanyDetails;