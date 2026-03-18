import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Button from "../../../components/common/Button";
import { Eye, EyeOff } from "lucide-react";
import '../../../assets/styles/auth.scss'

interface PersonalInfo {
  username: string;
  email: string;
  password: string;
  sapId: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  phoneNumber: string;
  alternateEmail: string;
  profilePicture: string;
  linkedin: string;
  github: string;
}

interface PersonalDetailsStepProps {
  personalInfo: PersonalInfo;
  onFormChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onPersonalInfoChange: (info: PersonalInfo) => void;
  onNext: () => void;
}

const PersonalDetailsStep: React.FC<PersonalDetailsStepProps> = ({
  personalInfo,
  onFormChange,
  onPersonalInfoChange,
  onNext,
}) => {
  const [dob, setDob] = useState<Date | null>(
    personalInfo.dateOfBirth ? new Date(personalInfo.dateOfBirth) : null
  );
  const [showPassword, setShowPassword] = useState(false);

  /* ================= EMAIL VALIDATION ================= */

  const emailHasCapital = /[A-Z]/.test(personalInfo.email);
  const emailFormatValid = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(
    personalInfo.email
  );

  const emailErrors: string[] = [];
  if (emailHasCapital) emailErrors.push("Email must not contain capital letters");
  if (!emailFormatValid) emailErrors.push("Invalid email format");

  const emailValid = emailErrors.length === 0;

  /* ================= PASSWORD VALIDATION ================= */

  const passwordErrors: string[] = [];

  if (personalInfo.password.length < 8) {
    passwordErrors.push("At least 8 characters");
  }
  if (!/[A-Z]/.test(personalInfo.password)) {
    passwordErrors.push("At least one uppercase letter");
  }
  if (!/[a-z]/.test(personalInfo.password)) {
    passwordErrors.push("At least one lowercase letter");
  }
  if (!/\d/.test(personalInfo.password)) {
    passwordErrors.push("At least one number");
  }
  if (!/[^\w\s]/.test(personalInfo.password)) {
    passwordErrors.push("At least one special character");
  }

  const passwordValid = passwordErrors.length === 0;

  /* ================= PHONE VALIDATION ================= */

  const phoneValid = /^[6-9]\d{9}$/.test(personalInfo.phoneNumber);

  const isStep1Valid = emailValid && phoneValid && passwordValid;

  /* ================= DATE HANDLER ================= */

  const handleDateChange = (date: Date | null) => {
    setDob(date);
    onFormChange({
      target: {
        name: "dateOfBirth",
        value: date ? date.toISOString() : "",
      },
    } as React.ChangeEvent<HTMLInputElement>);

    onPersonalInfoChange({
      ...personalInfo,
      dateOfBirth: date ? date.toISOString().split("T")[0] : "",
    });
  };

  return (
    <form className="sr-form">
      <h2>Personal details</h2>

      <div className="sr-field">
        <label>Username</label>
        <input
          name="username"
          placeholder="Enter username"
          value={personalInfo.username}
          onChange={onFormChange}
        />
      </div>

      {/* ================= EMAIL ================= */}
      <div className="sr-field">
        <label>Email</label>
        <input
          name="email"
          placeholder="example@gmail.com"
          value={personalInfo.email}
          onChange={onFormChange}
        />
        {personalInfo.email &&
          emailErrors.map((err, i) => (
            <small key={i} className="sr-error">
              {err}
            </small>
          ))}
      </div>

      {/* ================= PASSWORD ================= */}
      <div className="sr-field">
        <label>Password</label>
        <div className="password-input-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="********"
            name="password"
            value={personalInfo.password}
            onChange={onFormChange}
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        <small className="sr-hint">
          Password requirements:
        </small>
        {personalInfo.password &&
          passwordErrors.map((err, i) => (
            <small key={i} className="sr-error">
              • {err}
            </small>
          ))}
      </div>

      <div className="sr-field">
        <label>SAP ID</label>
        <input
          name="sapId"
          placeholder="Enter SAP ID"
          value={personalInfo.sapId}
          onChange={onFormChange}
        />
      </div>

      <div className="sr-grid-2">
        <div className="sr-field">
          <label>First Name</label>
          <input
            name="firstName"
            placeholder="First name"
            value={personalInfo.firstName}
            onChange={onFormChange}
          />
        </div>
        <div className="sr-field">
          <label>Last Name</label>
          <input
            name="lastName"
            placeholder="Last name"
            value={personalInfo.lastName}
            onChange={onFormChange}
          />
        </div>
      </div>

      <div className="sr-field">
        <label>LinkedIn</label>
        <input
          name="linkedin"
          placeholder="linkedin.com/in/username"
          value={personalInfo.linkedin}
          onChange={onFormChange}
        />
      </div>

      <div className="sr-field">
        <label>GitHub</label>
        <input
          name="github"
          placeholder="github.com/username"
          value={personalInfo.github}
          onChange={onFormChange}
        />
      </div>

      <div className="sr-grid-2">
        <div className="sr-field">
          <label>Date of Birth</label>
          <DatePicker
            selected={dob}
            onChange={handleDateChange}
            dateFormat="dd-MM-yyyy"
            placeholderText="DD-MM-YYYY"
            className="sr-date-input"
            showMonthDropdown
            showYearDropdown
            dropdownMode="select"
          />
        </div>

        <div className="sr-field select-wrapper">
          <label>Gender</label>
          <select
            name="gender"
            value={personalInfo.gender}
            onChange={onFormChange}
          >
            <option value="">Select gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div className="sr-field">
        <label>Phone Number</label>
        <input
          name="phoneNumber"
          placeholder="10-digit mobile number"
          value={personalInfo.phoneNumber}
          onChange={onFormChange}
          type="number"
        />
        {!phoneValid && personalInfo.phoneNumber && (
          <small className="sr-error">Invalid phone number</small>
        )}
      </div>

      <div className="sr-field">
        <label>Alternate Email</label>
        <input
          name="alternateEmail"
          placeholder="Optional"
          value={personalInfo.alternateEmail}
          onChange={onFormChange}
          type="email"
        />
      </div>

      <div className="sr-actions">
        <div></div>
        <Button
          type="button"
          variant="primary"
          className="btn-pill"
          onClick={onNext}
          disabled={!isStep1Valid}
        >
          Next
        </Button>
      </div>
    </form>
  );
};

export default PersonalDetailsStep;
