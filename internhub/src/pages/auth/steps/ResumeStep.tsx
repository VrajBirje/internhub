import React, { useState } from "react";
import html2pdf from "html2pdf.js";
import axios from "axios";
import Button from "../../../components/common/Button";
import { useAppDispatch } from "../../../store";
import { setResume } from "../../../store/studentSlice";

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

interface SkillItem {
  name: string;
  category: string;
  proficiencyLevel: string;
}

interface ExperienceItem {
  title: string;
  companyName: string;
  description: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
}

interface ProjectItem {
  projectName: string;
  description: string;
  startDate: string;
  endDate: string;
  technologies: string[];
  projectUrl: string;
}

interface SkillsInfo {
  skills: SkillItem[];
  experiences: ExperienceItem[];
  projects: ProjectItem[];
}

interface ResumeStepProps {
  personalInfo: PersonalInfo;
  educationInfo: EducationInfo[];
  skillsInfo: SkillsInfo;
  onPrevious: () => void;
  onComplete: () => void;
}

const ResumeStep: React.FC<ResumeStepProps> = ({
  personalInfo,
  educationInfo,
  skillsInfo,
  onPrevious,
  onComplete,
}) => {
  const [uploading, setUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState('');
  const dispatch = useAppDispatch();

  // Your Cloudinary upload preset and cloud name
  const CLOUD_NAME = 'djr60lz0r';
  const UPLOAD_PRESET = 'resume_upload';

  const handleFileUpload = async (e: any) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      alert('Please upload a PDF file');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file, file.name);
      formData.append('upload_preset', UPLOAD_PRESET);
      formData.append('folder', 'resumes');

      const response = await axios.post(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/raw/upload`,
        formData
      );
      
      console.log(response.data.resource_type);
      console.log(response.data.format);

      const pdfUrl = response.data.secure_url;
      setUploadedUrl(pdfUrl);

      // Store resume URL in redux (no base64)
      dispatch(setResume({ url: pdfUrl }));

      alert('Resume uploaded successfully!');
      console.log('[ResumeStep] Resume uploaded. URL:', pdfUrl);
    } catch (error) {
      console.error('[ResumeStep] Upload failed:', error);
      alert('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  // Helper function to format dates
  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = { month: 'long', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  // Function to generate PDF
  const generatePDF = () => {
    const element = document.getElementById('resume-preview');
    if (!element) return;

    const opt = {
      margin: 10,
      filename: `${personalInfo.firstName}_${personalInfo.lastName}_Resume.pdf`,
      image: { type: 'jpeg' as 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' as 'portrait' }
    };

    html2pdf().set(opt).from(element).save();
  };

  const isCategory = (category: any) => {
    const catLower = category.toLowerCase();
    return catLower.includes("frontend") || catLower.includes("backend") || catLower.includes("web development") || catLower.includes("mobile development") || catLower.includes("database") || catLower.includes("programming");
  };

  return (
    <div className="sr-form">
      <h2>Resume</h2>

      <div className="sr-field">
        <label>Upload resume (optional)</label>
        <input
          type="file"
          accept=".pdf"
          onChange={handleFileUpload}
          disabled={uploading}
        />
        <small className="sr-hint">
          Upload your existing resume or let us generate one for you
        </small>
      </div>

      {uploading && <p>Uploading... Please wait</p>}

      {uploadedUrl && (
        <div className="upload-success mt-2">
          <p className="text-success">✓ Resume uploaded!</p>
          <a
            href={uploadedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm btn-outline-primary"
          >
            View Resume
          </a>
        </div>
      )}

      <div className="sr-resume-preview">
        <h3>Resume Preview</h3>
        <p>
          A clean, professional resume generated using your information.
        </p>

        {/* Resume Preview Container */}
        <div className="resume-preview-container" id="resume-preview">
          {/* Resume Content - Following PDF format */}
          <div className="resume-content">
            {/* Header Section */}
            <div className="resume-header">
              <h1>{personalInfo.firstName} {personalInfo.lastName}</h1>
              <div className="contact-info">
                <div className="contact-row">
                  <span className="contact-item">{personalInfo.email}</span>
                  <span className="contact-item">|</span>
                  <span className="contact-item">{personalInfo.linkedin}</span>
                  <span className="contact-item">|</span>
                  <span className="contact-item">{personalInfo.phoneNumber}</span>
                  <span className="contact-item">|</span>
                  <span className="contact-item">{personalInfo.github}</span>
                </div>
              </div>
            </div>

            {/* Education Section */}
            <div className="resume-section">
              <h2 className="section-title">EDUCATION</h2>
              {educationInfo.sort((a, b) => a.displayOrder - b.displayOrder).map((edu, index) => (
                <div key={index} className="education-item">
                  <div className="education-header">
                    <div className="education-title">
                      <strong>{edu.courseName}</strong>
                      {edu.scoreType && edu.scoreValue && (
                        <span className="gpa">
                          {edu.scoreType}: {edu.scoreValue}
                          {edu.scoreType === 'CGPA' ? '' : '%'}
                        </span>
                      )}
                    </div>
                    <div className="education-period">
                      {edu.startYear} - {edu.isCurrentlyStudying ? 'Present' : edu.endYear}
                      {edu.isCurrentlyStudying && edu.currentYear && ` (Year ${edu.currentYear})`}
                    </div>
                  </div>
                  <div className="education-institution">
                    {edu.institutionName} | {edu.boardOrUniversity}
                  </div>
                  <div className="education-details">
                    {edu.branch && <span className="education-detail">Branch: {edu.branch}</span>}
                    {edu.location && <span className="education-detail">Location: {edu.location}</span>}
                    {edu.semester && !edu.isCurrentlyStudying && <span className="education-detail">Completed: Semester {edu.semester}</span>}
                    {edu.semester && edu.isCurrentlyStudying && <span className="education-detail">Currently: Semester {edu.semester}</span>}
                  </div>
                </div>
              ))}
            </div>

            {/* Skills Section */}
            <div className="resume-section">
              <h2 className="section-title">SKILLS</h2>
              <div className="skills-grid">
                {skillsInfo.skills.some(s =>
                  s.category.toLowerCase().includes("programming")
                ) && (
                    <div className="skill-category">
                      <strong>Programming Languages:</strong>
                      <span>
                        {skillsInfo.skills
                          .filter(s => s.category.toLowerCase().includes("programming"))
                          .map(s => s.name)
                          .join(", ")
                        }
                      </span>
                    </div>
                  )}
                {skillsInfo.skills.some(s =>
                  s.category.toLowerCase().includes("database") ||
                  s.category.toLowerCase().includes("frontend") ||
                  s.category.toLowerCase().includes("backend") ||
                  s.category.toLowerCase().includes("web development") ||
                  s.category.toLowerCase().includes("mobile development")
                ) && (
                    <div className="skill-category">
                      <strong>Frameworks & Database:</strong>
                      <span>
                        {skillsInfo.skills
                          .filter(s => s.category.toLowerCase().includes("database") ||
                            s.category.toLowerCase().includes("frontend") ||
                            s.category.toLowerCase().includes("backend") ||
                            s.category.toLowerCase().includes("web development") ||
                            s.category.toLowerCase().includes("mobile development"))
                          .map(s => s.name)
                          .join(", ")}
                      </span>
                    </div>
                  )}
                {skillsInfo.skills.some(s => !isCategory(s.category)) && (
                  <div className="skill-category">
                    <strong>Other Skills:</strong>
                    <span>
                      {skillsInfo.skills
                        .filter(s => !isCategory(s.category))
                        .map(s => s.name)
                        .join(", ")}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Experience Section */}
            <div className="resume-section">
              <h2 className="section-title">EXPERIENCE</h2>
              {skillsInfo.experiences.length > 0 ? skillsInfo.experiences.map((exp, index) => (
                <div key={index} className="experience-item">
                  <div className="experience-header">
                    <div className="experience-title">
                      <strong>{exp.title}</strong>
                    </div>
                    <div className="experience-period">
                      {formatDate(exp.startDate)} - {exp.isCurrent ? "Present" : formatDate(exp.endDate)}
                    </div>
                  </div>
                  <div className="experience-company">{exp.companyName}</div>
                  <ul className="experience-description">
                    {exp.description.split('. ').filter(point => point.trim()).map((point, i) => (
                      <li key={i}>{point}{point.endsWith('.') ? '' : '.'}</li>
                    ))}
                  </ul>
                </div>
              )) : (
                <div className="experience-item">
                  <div className="experience-header">
                    <div className="experience-title">
                      <strong>No Experience Added</strong>
                    </div>
                  </div>
                  <div className="experience-company">Add your work/internship experience</div>
                </div>
              )}
            </div>

            {/* Projects Section */}
            <div className="resume-section">
              <h2 className="section-title">PROJECTS</h2>
              {skillsInfo.projects.length > 0 ? skillsInfo.projects.map((project, index) => (
                <div key={index} className="project-item">
                  <div className="project-header">
                    <div className="project-title">
                      <strong>{project.projectName}</strong>
                      {project.projectUrl && (
                        <span className="project-link"> | <a href={project.projectUrl} target="_blank" rel="noopener noreferrer">{project.projectUrl}</a></span>
                      )}
                    </div>
                  </div>
                  <div className="project-technologies">
                    {project.technologies.join(", ")}
                  </div>
                  <ul className="project-description">
                    {project.description.split('. ').filter(point => point.trim()).map((point, i) => (
                      <li key={i}>{point}{point.endsWith('.') ? '' : '.'}</li>
                    ))}
                  </ul>
                </div>
              )) : (
                <div className="project-item">
                  <div className="project-header">
                    <div className="project-title">
                      <strong>No Projects Added</strong>
                    </div>
                  </div>
                  <div className="project-technologies">
                    Add your projects with technologies used
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="resume-actions">
          <Button
            variant="outline"
            className="btn-pill"
            onClick={generatePDF}
          >
            Download PDF
          </Button>
          <Button
            variant="outline"
            className="btn-pill"
            onClick={() => window.print()}
          >
            Print Resume
          </Button>
        </div>
      </div>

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
          className="btn-pill"
          onClick={onComplete}
        >
          Complete registration
        </Button>
      </div>
    </div>
  );
};

export default ResumeStep;
