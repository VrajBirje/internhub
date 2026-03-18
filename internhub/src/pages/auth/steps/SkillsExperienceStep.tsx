import React, { useMemo, useRef } from "react";
import Button from "../../../components/common/Button";
import { skills } from "../../../assets/dummy";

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

interface SkillsExperienceStepProps {
  selectedSkills: SkillItem[];
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  newExperience: ExperienceItem;
  newProject: ProjectItem;
  currentTechnology: string;
  searchTerm: string;
  selectedSkillId: string;
  onSearchTermChange: (term: string) => void;
  onSkillSelect: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onRemoveSkill: (skillName: string) => void;
  onSkillProficiencyChange: (skillName: string, level: string) => void;
  onExperienceChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onAddExperience: () => void;
  onRemoveExperience: (index: number) => void;
  onProjectChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onCurrentTechnologyChange: (tech: string) => void;
  onAddTechnology: () => void;
  onRemoveTechnology: (techIndex: number) => void;
  onAddProject: () => void;
  onRemoveProject: (index: number) => void;
  onPrevious: () => void;
  onNext: () => void;
}

const SkillsExperienceStep: React.FC<SkillsExperienceStepProps> = ({
  selectedSkills,
  experiences,
  projects,
  newExperience,
  newProject,
  currentTechnology,
  searchTerm,
  selectedSkillId,
  onSearchTermChange,
  onSkillSelect,
  onRemoveSkill,
  onSkillProficiencyChange,
  onExperienceChange,
  onAddExperience,
  onRemoveExperience,
  onProjectChange,
  onCurrentTechnologyChange,
  onAddTechnology,
  onRemoveTechnology,
  onAddProject,
  onRemoveProject,
  onPrevious,
  onNext,
}) => {
  const draggingRef = useRef<string | null>(null);
  const sliderRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  // Filter skills based on search term
  const filteredSkills = useMemo(() => {
    if (!searchTerm.trim()) return skills;

    const term = searchTerm.toLowerCase();
    return skills.filter((skill: any) =>
      skill.skill_name.toLowerCase().includes(term) ||
      skill.category.toLowerCase().includes(term)
    );
  }, [searchTerm]);

  // Get proficiency level color
  const getProficiencyColor = (level: string) => {
    switch (level) {
      case "Beginner": return "#28a745";
      case "Intermediate": return "#ffc107";
      case "Advanced": return "#dc3545";
      default: return "#6c757d";
    }
  };

  // Convert proficiency level to percentage
  const getProficiencyPercentage = (level: string): number => {
    switch (level) {
      case "Beginner": return 0;
      case "Intermediate": return 50;
      case "Advanced": return 100;
      default: return 0;
    }
  };

  // Convert percentage to proficiency level
  const getProficiencyFromPercentage = (percentage: number): string => {
    if (percentage < 25) return "Beginner";
    if (percentage < 75) return "Intermediate";
    return "Advanced";
  };

  // Handle mouse down on slider thumb
  const handleSliderMouseDown = (skillName: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    draggingRef.current = skillName;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      if (!draggingRef.current) return;

      const sliderContainer = sliderRefs.current[skillName];
      if (!sliderContainer) return;

      const rect = sliderContainer.getBoundingClientRect();
      const x = Math.max(0, Math.min(moveEvent.clientX - rect.left, rect.width));
      const percentage = (x / rect.width) * 100;

      onSkillProficiencyChange(skillName, getProficiencyFromPercentage(percentage));
    };

    const handleMouseUp = () => {
      draggingRef.current = null;
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  // Handle click on slider track
  const handleSliderClick = (skillName: string, e: React.MouseEvent) => {
    if (draggingRef.current) return;

    const sliderContainer = e.currentTarget as HTMLDivElement;
    const rect = sliderContainer.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;

    onSkillProficiencyChange(skillName, getProficiencyFromPercentage(percentage));
  };

  // Set slider ref
  const setSliderRef = (skillName: string, element: HTMLDivElement | null) => {
    sliderRefs.current[skillName] = element;
  };

  const isCategory = (category: any) => {
    const catLower = category.toLowerCase();
    return catLower.includes("frontend") || catLower.includes("backend") || catLower.includes("web development") || catLower.includes("mobile development") || catLower.includes("database") || catLower.includes("programming");
  };

  return (
    <form className="sr-form">
      <h2>Skills & experience</h2>

      <div className="sr-field">
        <label>Search and Select Skill</label>
        <div className="skill-search-container">
          <input
            type="text"
            className="skill-search-input"
            placeholder="Search skills..."
            value={searchTerm}
            onChange={(e) => onSearchTermChange(e.target.value)}
          />
          <div className="skill-search-dropdown">
            <select
              value={selectedSkillId}
              onChange={onSkillSelect}
              className="skill-dropdown"
              size={5}
            >
              <option value="">-- Select a skill --</option>
              {filteredSkills.map((skill: any) => (
                <option
                  key={skill._id}
                  value={skill._id}
                  disabled={selectedSkills.some(s => s.name === skill.skill_name)}
                >
                  {skill.skill_name} ({skill.category})
                </option>
              ))}
            </select>
            {filteredSkills.length === 0 && (
              <div className="no-results">No skills found</div>
            )}
          </div>
          <small className="sr-hint">
            Type to search skills. Select from dropdown to add.
          </small>
        </div>
      </div>

      {selectedSkills.length > 0 && (
        <div className="sr-selected-skills">
          <div className="skills-header">
            <label>Your Skills ({selectedSkills.length})</label>
            <div className="proficiency-legend">
              <span className="legend-item">
                <span className="legend-dot beginner"></span>
                Beginner
              </span>
              <span className="legend-item">
                <span className="legend-dot intermediate"></span>
                Intermediate
              </span>
              <span className="legend-item">
                <span className="legend-dot advanced"></span>
                Advanced
              </span>
            </div>
          </div>
          <div className="skills-list">
            {selectedSkills.map((skill: any) => {
              const percentage = getProficiencyPercentage(skill.proficiencyLevel);

              return (
                <div key={skill.name} className="skill-item">
                  <div className="skill-info-section">
                    <div className="skill-header">
                      <div className="skill-name-wrapper">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-category">{skill.category}</span>
                      </div>
                    </div>
                  </div>

                  <div className="skill-proficiency-section">
                    <div className="proficiency-slider-wrapper">
                      <div className="slider-header">
                        <span
                          className="proficiency-level"
                          style={{ color: getProficiencyColor(skill.proficiencyLevel) }}
                        >
                          {skill.proficiencyLevel}
                        </span>
                        <span className="proficiency-hint">
                          Drag or click to adjust
                        </span>
                      </div>

                      <div
                        ref={(el) => setSliderRef(skill.name, el)}
                        className="slider-container"
                        onClick={(e) => handleSliderClick(skill.name, e)}
                      >
                        <div className="slider-track">
                          <div
                            className="slider-fill"
                            style={{
                              width: `${percentage}%`,
                              backgroundColor: getProficiencyColor(skill.proficiencyLevel)
                            }}
                          ></div>

                          <div className="slider-markers">
                            <div className="marker" style={{ left: '0%' }}>
                              <div className="marker-dot"></div>
                              <span className="marker-label">Beginner</span>
                            </div>
                            <div className="marker" style={{ left: '50%' }}>
                              <div className="marker-dot"></div>
                              <span className="marker-label">Intermediate</span>
                            </div>
                            <div className="marker" style={{ left: '100%' }}>
                              <div className="marker-dot"></div>
                              <span className="marker-label">Advanced</span>
                            </div>
                          </div>

                          <div
                            className="slider-thumb"
                            style={{
                              left: `${percentage}%`,
                              backgroundColor: getProficiencyColor(skill.proficiencyLevel)
                            }}
                            onMouseDown={(e) => handleSliderMouseDown(skill.name, e)}
                          >
                            <div className="thumb-indicator"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="skill-remove"
                    onClick={() => onRemoveSkill(skill.name)}
                  >
                    ✕
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Experience section */}
      <div className="experience-section">
        <div className="section-header">
          <label>Add Experience</label>
          <small>Add your work/internship experience</small>
        </div>

        <div className="experience-form">
          <div className="sr-grid-2">
            <div className="sr-field">
              <label>Job Title *</label>
              <input
                type="text"
                name="title"
                value={newExperience.title}
                onChange={onExperienceChange}
                placeholder="e.g., Frontend Developer Intern"
              />
            </div>
            <div className="sr-field">
              <label>Company Name *</label>
              <input
                type="text"
                name="companyName"
                value={newExperience.companyName}
                onChange={onExperienceChange}
                placeholder="e.g., Tech Solutions Inc."
              />
            </div>
          </div>

          <div className="sr-field">
            <label>Description</label>
            <textarea
              name="description"
              value={newExperience.description}
              onChange={onExperienceChange}
              placeholder="Briefly describe your responsibilities and achievements..."
              rows={2}
            />
          </div>

          <div className="sr-grid-3">
            <div className="sr-field">
              <label>Start Date *</label>
              <input
                type="date"
                name="startDate"
                value={newExperience.startDate}
                onChange={onExperienceChange}
              />
            </div>
            <div className="sr-field">
              <label>End Date</label>
              <input
                type="date"
                name="endDate"
                value={newExperience.endDate}
                onChange={onExperienceChange}
                disabled={newExperience.isCurrent}
              />
            </div>
            <div className="sr-field checkbox-field">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="isCurrent"
                  checked={newExperience.isCurrent}
                  onChange={onExperienceChange}
                />
                <span>Currently working here</span>
              </label>
            </div>
          </div>

          <div className="form-actions">
            <Button
              type="button"
              variant="outline"
              className="btn-pill"
              onClick={onAddExperience}
            >
              + Add Experience
            </Button>
          </div>
        </div>

        {/* Experience list */}
        {experiences.length > 0 && (
          <div className="experience-list">
            <label>Your Experiences ({experiences.length})</label>
            <div className="items-list">
              {experiences.map((exp, index) => (
                <div key={index} className="item-card">
                  <div className="item-header">
                    <div className="item-title">
                      <h4>{exp.title}</h4>
                      <span className="item-company">{exp.companyName}</span>
                    </div>
                    <button
                      type="button"
                      className="item-remove"
                      onClick={() => onRemoveExperience(index)}
                    >
                      ✕
                    </button>
                  </div>
                  <div className="item-body">
                    <p>{exp.description}</p>
                    <div className="item-dates">
                      <span>{exp.startDate} to {exp.isCurrent ? "Present" : exp.endDate}</span>
                      {exp.isCurrent && <span className="current-badge">Current</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Projects section */}
      <div className="projects-section">
        <div className="section-header">
          <label>Add Projects</label>
          <small>Add your academic/personal projects</small>
        </div>

        <div className="project-form">
          <div className="sr-grid-2">
            <div className="sr-field">
              <label>Project Name *</label>
              <input
                type="text"
                name="projectName"
                value={newProject.projectName}
                onChange={onProjectChange}
                placeholder="e.g., E-Commerce Platform"
              />
            </div>
            <div className="sr-field">
              <label>Project URL</label>
              <input
                type="url"
                name="projectUrl"
                value={newProject.projectUrl}
                onChange={onProjectChange}
                placeholder="https://github.com/username/project"
              />
            </div>
          </div>

          <div className="sr-field">
            <label>Description</label>
            <textarea
              name="description"
              value={newProject.description}
              onChange={onProjectChange}
              placeholder="Describe the project, its features, and your role..."
              rows={2}
            />
          </div>

          <div className="sr-grid-2">
            <div className="sr-field">
              <label>Start Date *</label>
              <input
                type="date"
                name="startDate"
                value={newProject.startDate}
                onChange={onProjectChange}
              />
            </div>
            <div className="sr-field">
              <label>End Date</label>
              <input
                type="date"
                name="endDate"
                value={newProject.endDate}
                onChange={onProjectChange}
              />
            </div>
          </div>

          <div className="sr-field">
            <label>Technologies Used</label>
            <div className="technologies-input">
              <input
                type="text"
                value={currentTechnology}
                onChange={(e) => onCurrentTechnologyChange(e.target.value)}
                placeholder="e.g., React, Node.js, MongoDB"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), onAddTechnology())}
              />
              <Button
                type="button"
                variant="outline"
                size="small"
                onClick={onAddTechnology}
              >
                Add
              </Button>
            </div>
            {newProject.technologies.length > 0 && (
              <div className="technologies-tags">
                {newProject.technologies.map((tech, index) => (
                  <span key={index} className="tech-tag">
                    {tech}
                    <button
                      type="button"
                      className="tech-remove"
                      onClick={() => onRemoveTechnology(index)}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="form-actions">
            <Button
              type="button"
              variant="outline"
              className="btn-pill"
              onClick={onAddProject}
            >
              + Add Project
            </Button>
          </div>
        </div>

        {/* Projects list */}
        {projects.length > 0 && (
          <div className="projects-list">
            <label>Your Projects ({projects.length})</label>
            <div className="items-list">
              {projects.map((project, index) => (
                <div key={index} className="item-card">
                  <div className="item-header">
                    <div className="item-title">
                      <h4>{project.projectName}</h4>
                      {project.projectUrl && (
                        <a href={project.projectUrl} target="_blank" rel="noopener noreferrer" className="project-link">
                          🔗 View Project
                        </a>
                      )}
                    </div>
                    <button
                      type="button"
                      className="item-remove"
                      onClick={() => onRemoveProject(index)}
                    >
                      ✕
                    </button>
                  </div>
                  <div className="item-body">
                    <p>{project.description}</p>
                    <div className="item-dates">
                      <span>{project.startDate} to {project.endDate || "Present"}</span>
                    </div>
                    {project.technologies.length > 0 && (
                      <div className="technologies-tags">
                        {project.technologies.map((tech, techIndex) => (
                          <span key={techIndex} className="tech-tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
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
          type="button"
          className="btn-pill"
          onClick={onNext}
        >
          Next
        </Button>
      </div>
    </form>
  );
};

export default SkillsExperienceStep;
