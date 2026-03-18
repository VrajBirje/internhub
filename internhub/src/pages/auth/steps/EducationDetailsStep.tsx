import React from "react";
import Button from "../../../components/common/Button";

interface EducationInfo {
  educationType: 'School' | 'Junior College' | 'Diploma' | 'Degree' | 'Post Graduation';
  institutionName: string;
  courseName: string;
  startYear: number;
  endYear: number;
  isCurrentlyStudying: boolean;
  currentYear?: number;
  scoreType: 'Percentage' | 'CGPA' | 'Grade' | null;
  scoreValue: number;
  boardOrUniversity: string;
  branch?: string;
  semester?: number;
  location: string;
  displayOrder: number;
}

interface EducationDetailsStepProps {
  educationInfo: EducationInfo[];
  newEducation: EducationInfo;
  onEducationChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  onAddEducation: () => void;
  onRemoveEducation: (index: number) => void;
  onPrevious: () => void;
  onNext: () => void;
}

const EducationDetailsStep: React.FC<EducationDetailsStepProps> = ({
  educationInfo,
  newEducation,
  onEducationChange,
  onAddEducation,
  onRemoveEducation,
  onPrevious,
  onNext,
}) => {
  return (
    <form className="sr-form">
      <h2>Education details</h2>
      <p className="section-description">
        Add your educational qualifications in chronological order (most recent first).
      </p>

      {/* Education Form */}
      <div className="education-form-section">
        <div className="section-header">
          <label>Add Education</label>
          <small>Add your educational qualifications</small>
        </div>

        <div className="education-form">
          <div className="sr-grid-2">
            <div className="sr-field select-wrapper">
              <label>Education Type *</label>
              <select
                name="educationType"
                value={newEducation.educationType}
                onChange={onEducationChange}
              >
                <option value="School">School (10th/12th)</option>
                <option value="Junior College">Junior College</option>
                <option value="Diploma">Diploma</option>
                <option value="Degree">Degree</option>
                <option value="Post Graduation">Post Graduation</option>
              </select>
            </div>
            <div className="sr-field">
              <label>Institution Name *</label>
              <input
                type="text"
                name="institutionName"
                value={newEducation.institutionName}
                onChange={onEducationChange}
                placeholder="e.g., Dwarkadas J. Sanghvi College of Engineering"
              />
            </div>
          </div>

          <div className="sr-field">
            <label>Course Name *</label>
            <input
              type="text"
              name="courseName"
              value={newEducation.courseName}
              onChange={onEducationChange}
              placeholder="e.g., B.Tech in Computer Engineering"
            />
          </div>

          <div className="sr-grid-3">
            <div className="sr-field select-wrapper">
              <label>Start Year *</label>
              <select
                name="startYear"
                value={newEducation.startYear}
                onChange={onEducationChange}
              >
                {Array.from({ length: 37 }, (_, i) => new Date().getFullYear() - 29 + i).map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
            <div className="sr-field select-wrapper">
              <label>End Year {newEducation.isCurrentlyStudying ? '(Expected)' : ''}</label>
              <select
                name="endYear"
                value={newEducation.endYear || ''}
                onChange={onEducationChange}
              // disabled={newEducation.isCurrentlyStudying}
              >
                <option value="">Select year</option>
                {Array.from({ length: 35 }, (_, i) => new Date().getFullYear() - 29 + i).map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
            <div className="sr-field checkbox-field">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="isCurrentlyStudying"
                  checked={newEducation.isCurrentlyStudying}
                  onChange={onEducationChange}
                />
                <span>Currently Studying</span>
              </label>
            </div>
          </div>

          {newEducation.isCurrentlyStudying && (
            <div className="sr-grid-2">
              <div className="sr-field select-wrapper">
                <label>Current Year/Semester</label>
                <select
                  name="currentYear"
                  value={newEducation.currentYear || ''}
                  onChange={onEducationChange}
                >
                  <option value="">Select</option>
                  {Array.from({ length: 8 }, (_, i) => i + 1).map(num => (
                    <option key={num} value={num}>
                      {newEducation.educationType === 'Degree' || newEducation.educationType === 'Post Graduation' ? `Year ${num}` : `Semester ${num}`}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          <div className="sr-grid-3">
            <div className="sr-field select-wrapper">
              <label>Score Type</label>
              <select
                name="scoreType"
                value={newEducation.scoreType || ''}
                onChange={onEducationChange}
              >
                <option value="">Select type</option>
                <option value="Percentage">Percentage</option>
                <option value="CGPA">CGPA</option>
                <option value="Grade">Grade</option>
              </select>
            </div>
            <div className="sr-field">
              <label>Score Value</label>
              <input
                type="text"               
                name="scoreValue"
                value={newEducation.scoreValue ?? ""}
                onChange={onEducationChange}
                placeholder="e.g., 9.22 or 92.5"
                // pattern="^\d*\.?\d*$"
                // min="0"
                max={newEducation.scoreType === "CGPA" ? 10 : 100}
              />


            </div>
            <div className="sr-field">
              <label>Board/University</label>
              <input
                type="text"
                name="boardOrUniversity"
                value={newEducation.boardOrUniversity}
                onChange={onEducationChange}
                placeholder="e.g., Mumbai University"
              />
            </div>
          </div>

          {(newEducation.educationType === 'Degree' || newEducation.educationType === 'Diploma') && (
            <div className="sr-grid-2">
              <div className="sr-field">
                <label>Branch/Stream</label>
                <input
                  type="text"
                  name="branch"
                  value={newEducation.branch || ''}
                  onChange={onEducationChange}
                  placeholder="e.g., Computer Engineering"
                />
              </div>
              <div className="sr-field select-wrapper">
                <label>Current Semester</label>
                <select
                  name="semester"
                  value={newEducation.semester || ''}
                  onChange={onEducationChange}
                >
                  <option value="">Select</option>
                  {Array.from({ length: 8 }, (_, i) => i + 1).map(num => (
                    <option key={num} value={num}>Semester {num}</option>
                  ))}
                </select>
              </div>
            </div>
          )}

          <div className="sr-field">
            <label>Location</label>
            <input
              type="text"
              name="location"
              value={newEducation.location}
              onChange={onEducationChange}
              placeholder="e.g., Mumbai, India"
            />
          </div>

          <div className="form-actions">
            <Button
              type="button"
              variant="outline"
              className="btn-pill"
              onClick={onAddEducation}
            >
              + Add Education
            </Button>
          </div>
        </div>
      </div>

      {/* Education List */}
      {educationInfo.length > 0 && (
        <div className="education-list-section">
          <div className="section-header">
            <label>Your Education ({educationInfo.length})</label>
            <small>Drag to reorder or click remove to delete</small>
          </div>

          <div className="education-list">
            {educationInfo.map((edu, index) => (
              <div key={index} className="education-card">
                <div className="education-card-header">
                  <div className="education-type-badge">
                    {edu.educationType}
                  </div>
                  <button
                    type="button"
                    className="item-remove"
                    onClick={() => onRemoveEducation(index)}
                  >
                    ✕
                  </button>
                </div>

                <div className="education-card-body">
                  <h4>{edu.courseName}</h4>
                  <div className="education-institution">{edu.institutionName}</div>

                  <div className="education-details">
                    <div className="detail-item">
                      <span className="detail-label">Board/University:</span>
                      <span className="detail-value">{edu.boardOrUniversity}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Duration:</span>
                      <span className="detail-value">
                        {edu.startYear} - {edu.isCurrentlyStudying ? 'Present' : edu.endYear}
                        {edu.isCurrentlyStudying && edu.currentYear && ` (Year ${edu.currentYear})`}
                      </span>
                    </div>
                    {edu.branch && (
                      <div className="detail-item">
                        <span className="detail-label">Branch:</span>
                        <span className="detail-value">{edu.branch}</span>
                      </div>
                    )}
                    {edu.scoreType && edu.scoreValue && (
                      <div className="detail-item">
                        <span className="detail-label">Score:</span>
                        <span className="detail-value">
                          {edu.scoreValue} {edu.scoreType === 'CGPA' ? 'CGPA' : '%'}
                        </span>
                      </div>
                    )}
                    <div className="detail-item">
                      <span className="detail-label">Location:</span>
                      <span className="detail-value">{edu.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="sr-actions">
        <Button
          variant="outline"
          type="button"
          className="btn-pill"
          onClick={onPrevious}
        >
          Previous
        </Button>
        <Button
          variant="primary"
          type="button"
          className="btn-pill"
          onClick={onNext}
          disabled={educationInfo.length === 0}
        >
          Next
        </Button>
      </div>
    </form>
  );
};

export default EducationDetailsStep;
