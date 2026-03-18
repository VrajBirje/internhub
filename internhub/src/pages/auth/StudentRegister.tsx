import React, { useState } from "react";
import "./../../assets/styles/studentregister.scss";
// @ts-expect-error JS dummy data without types
import { skills } from "../../assets/dummy";
import PersonalDetailsStep from "./steps/PersonalDetailsStep";
import EducationDetailsStep from "./steps/EducationDetailsStep";
import SkillsExperienceStep from "./steps/SkillsExperienceStep";
import ResumeStep from "./steps/ResumeStep";
import { useAppDispatch, useAppSelector } from "../../store";
import {
  completeStudentRegistration,
  type EducationInfo,
  type ExperienceItem,
  type PersonalInfo,
  type ProjectItem,
  setEducation,
  setPersonalInfo,
  setSkills,
  setExperiences,
  setProjects,
  type SkillItem,
  updatePersonalField,
  setEmailVerified,
  resetRegistrationState,
} from "../../store/studentSlice";
import EmailVerificationModal from "../../components/EmailVerificationModal";
import { useNavigate } from "react-router-dom";

const StudentRegister: React.FC = () => {
  const [step, setStep] = useState(1);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const {
    personalInfo,
    education: educationInfo,
    skills: skillsFromStore,
    experiences: experiencesFromStore,
    projects: projectsFromStore,
    resumes,
    status: registrationStatus,
  } = useAppSelector((state) => state.studentRegistration);

  const [selectedSkills, setSelectedSkills] = useState<SkillItem[]>(skillsFromStore.length ? skillsFromStore : [
    {
      name: "JavaScript",
      category: "Programming",
      proficiencyLevel: "Advanced"
    },
    {
      name: "React",
      category: "Frontend",
      proficiencyLevel: "Intermediate"
    },
    {
      name: "Node.js",
      category: "Backend",
      proficiencyLevel: "Intermediate"
    },
    {
      name: "MongoDB",
      category: "Database",
      proficiencyLevel: "Beginner"
    }
  ]);
  const [selectedSkillId, setSelectedSkillId] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState("");

  const [experiences, setExperiencesState] = useState<ExperienceItem[]>(experiencesFromStore.length ? experiencesFromStore : [
    {
      title: "Frontend Developer Intern",
      companyName: "Tech Solutions Inc.",
      description: "Developed responsive web applications using React and Redux. Collaborated with backend team for API integration.",
      startDate: "2023-05-01",
      endDate: "2023-08-31",
      isCurrent: false
    },
    {
      title: "Web Development Trainee",
      companyName: "Code Camp Pvt. Ltd.",
      description: "Learned full-stack development and built several projects.",
      startDate: "2022-12-01",
      endDate: "2023-02-28",
      isCurrent: false
    }
  ]);
  const [newExperience, setNewExperience] = useState<ExperienceItem>({
    title: "",
    companyName: "",
    description: "",
    startDate: "",
    endDate: "",
    isCurrent: false,
  });

  const [projects, setProjectsState] = useState<ProjectItem[]>(projectsFromStore.length ? projectsFromStore : [
    {
      projectName: "E-Commerce Platform",
      description: "Full-stack e-commerce website with user authentication, product catalog, and payment integration.",
      startDate: "2023-03-01",
      endDate: "2023-04-30",
      technologies: ["React", "Node.js", "MongoDB", "Express"],
      projectUrl: "https://github.com/rajpatel/ecommerce-platform"
    },
    {
      projectName: "Task Management App",
      description: "A collaborative task management application with real-time updates.",
      startDate: "2023-01-15",
      endDate: "2023-02-28",
      technologies: ["Vue.js", "Firebase", "CSS3"],
      projectUrl: "https://github.com/rajpatel/task-manager"
    }
  ]);
  const [newProject, setNewProject] = useState<ProjectItem>({
    projectName: "",
    description: "",
    startDate: "",
    endDate: "",
    technologies: [],
    projectUrl: "",
  });
  const [currentTechnology, setCurrentTechnology] = useState("");

  // Education form state
  const [newEducation, setNewEducation] = useState<EducationInfo>({
    educationType: "Degree",
    institutionName: "",
    courseName: "",
    startYear: new Date().getFullYear(),
    endYear: new Date().getFullYear() + 4,
    isCurrentlyStudying: false,
    scoreType: "CGPA",
    scoreValue: 0,
    boardOrUniversity: "",
    branch: "",
    semester: 1,
    location: "",
    displayOrder: 0
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    if (['username', 'email', 'password', 'sapId', 'firstName', 'lastName', 'gender', 'github', 'linkedin'].includes(name)) {
      dispatch(updatePersonalField({ field: name as keyof PersonalInfo, value }));
    }
    if (name === 'phoneNumber') {
      dispatch(updatePersonalField({ field: 'phoneNumber', value }));
    }
    if (name === 'altEmail') {
      dispatch(updatePersonalField({ field: 'alternateEmail', value }));
    }
  };

  const handlePersonalInfoChange = (info: PersonalInfo) => {
    dispatch(setPersonalInfo(info));
  };

  // Handle education form changes
  const handleEducationChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;

    if (type === 'checkbox') {
      const checkbox = e.target as HTMLInputElement;
      setNewEducation(prev => ({
        ...prev,
        [name]: checkbox.checked,
        ...(name === 'isCurrentlyStudying' && checkbox.checked ? { endYear: undefined } : {})
      }));
    }
    // else if (name === 'startYear' || name === 'endYear' || name === 'scoreValue' || name === 'semester' || name === 'currentYear') {
    //   setNewEducation(prev => ({
    //     ...prev,
    //     [name]: value ? parseInt(value) : undefined
    //   }));
    // } 
    else {
      setNewEducation(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  // Add new education
  const handleAddEducation = () => {
    if (!newEducation.institutionName.trim() || !newEducation.courseName.trim()) {
      alert("Please fill in Institution Name and Course Name");
      return;
    }

    const educationToAdd: EducationInfo = {
      ...newEducation,
      displayOrder: educationInfo.length + 1
    };

    const updated = [...educationInfo, educationToAdd];
    dispatch(setEducation(updated));

    // Reset form
    setNewEducation({
      educationType: "Degree",
      institutionName: "",
      courseName: "",
      startYear: new Date().getFullYear(),
      endYear: new Date().getFullYear() + 4,
      isCurrentlyStudying: false,
      scoreType: "CGPA",
      scoreValue: 0,
      boardOrUniversity: "",
      branch: "",
      semester: 1,
      location: "",
      displayOrder: 0
    });
  };

  // Remove education
  const handleRemoveEducation = (index: number) => {
    const updated = educationInfo.filter((_: EducationInfo, i: number) => i !== index);
    dispatch(setEducation(updated));
  };

  // Handle skill selection from dropdown
  const handleSkillSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const skillId = e.target.value;
    if (!skillId) return;

    const selectedSkill = skills.find((skill: any) => skill._id === skillId);
    if (selectedSkill && !selectedSkills.some(s => s.name === selectedSkill.skill_name)) {
      const newSkill: SkillItem = {
        name: selectedSkill.skill_name,
        category: selectedSkill.category,
        proficiencyLevel: "Beginner"
      };
      setSelectedSkills([...selectedSkills, newSkill]);
    }
    setSelectedSkillId("");
    setSearchTerm("");
  };

  // Handle skill proficiency change
  const handleSkillProficiencyChange = (skillName: string, level: string) => {
    const updated = selectedSkills.map(skill => {
      if (skill.name === skillName) {
        return {
          ...skill,
          proficiencyLevel: level
        };
      }
      return skill;
    });
    setSelectedSkills(updated);
    dispatch(setSkills(updated));
  };

  // Remove a skill
  const handleRemoveSkill = (skillName: string) => {
    const updated = selectedSkills.filter(skill => skill.name !== skillName);
    setSelectedSkills(updated);
    dispatch(setSkills(updated));
  };

  // Handle experience form changes
  const handleExperienceChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checkbox = e.target as HTMLInputElement;
      setNewExperience({
        ...newExperience,
        [name]: checkbox.checked,
        ...(checkbox.checked && { endDate: "" }) // Clear end date if current
      });
    } else {
      setNewExperience({
        ...newExperience,
        [name]: value
      });
    }
  };

  // Add experience
  const handleAddExperience = () => {
    if (!newExperience.title.trim() || !newExperience.companyName.trim() || !newExperience.startDate) {
      alert("Please fill in all required fields (Title, Company, Start Date)");
      return;
    }

    const updated = [...experiences, { ...newExperience }];
    setExperiencesState(updated);
    dispatch(setExperiences(updated));
    setNewExperience({
      title: "",
      companyName: "",
      description: "",
      startDate: "",
      endDate: "",
      isCurrent: false,
    });
  };

  // Remove experience
  const handleRemoveExperience = (index: number) => {
    const updated = experiences.filter((_, i) => i !== index);
    setExperiencesState(updated);
    dispatch(setExperiences(updated));
  };

  // Handle project form changes
  const handleProjectChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewProject({
      ...newProject,
      [name]: value
    });
  };

  // Add technology
  const handleAddTechnology = () => {
    if (currentTechnology.trim()) {
      setNewProject({
        ...newProject,
        technologies: [...newProject.technologies, currentTechnology.trim()]
      });
      setCurrentTechnology("");
    }
  };

  // Remove technology
  const handleRemoveTechnology = (techIndex: number) => {
    setNewProject({
      ...newProject,
      technologies: newProject.technologies.filter((_, i: number) => i !== techIndex)
    });
  };

  // Add project
  const handleAddProject = () => {
    if (!newProject.projectName.trim() || !newProject.startDate) {
      alert("Please fill in all required fields (Project Name, Start Date)");
      return;
    }

    const updated = [...projects, { ...newProject }];
    setProjectsState(updated);
    dispatch(setProjects(updated));
    setNewProject({
      projectName: "",
      description: "",
      startDate: "",
      endDate: "",
      technologies: [],
      projectUrl: "",
    });
  };

  // Remove project
  const handleRemoveProject = (index: number) => {
    const updated = projects.filter((_, i) => i !== index);
    setProjectsState(updated);
    dispatch(setProjects(updated));
  };

  // Handle next button clicks with logging
  const [showVerificationModal, setShowVerificationModal] = useState(false);

  const validateStep1 = (): boolean => {
    const {
      username,
      email,
      password,
      sapId,
      firstName,
      lastName,
      dateOfBirth,
      gender,
      phoneNumber,
      linkedin,
      github,
    } = personalInfo;

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const phoneValid = /^[6-9]\d{9}$/.test(phoneNumber);
    const passwordValid =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/.test(password);

    if (
      !username.trim() ||
      !email.trim() ||
      !password.trim() ||
      !sapId.trim() ||
      !firstName.trim() ||
      !lastName.trim() ||
      !dateOfBirth ||
      !gender ||
      !phoneNumber.trim() ||
      !linkedin.trim() ||
      !github.trim()
    ) {
      alert("Please fill all personal details. Alternate email is optional.");
      return false;
    }

    if (!emailValid) {
      alert("Please enter a valid email address.");
      return false;
    }

    if (!phoneValid) {
      alert("Please enter a valid 10-digit phone number starting with 6-9.");
      return false;
    }

    if (!passwordValid) {
      alert(
        "Password must be at least 8 characters and contain an uppercase letter, a number, and a special character."
      );
      return false;
    }

    return true;
  };

  const validateStep2 = (): boolean => {
    if (educationInfo.length === 0) {
      alert("Please add at least one education entry.");
      return false;
    }
    return true;
  };

  const validateStep3 = (): boolean => {
    if (selectedSkills.length === 0) {
      alert("Please add at least one skill.");
      return false;
    }
    return true;
  };

  const handleNextStep1 = () => {
    if (!validateStep1()) return;
    setStep(2);
  };

  const handleNextStep2 = () => {
    if (!validateStep2()) return;
    setStep(3);
  };

  const handleNextStep3 = () => {
    if (!validateStep3()) return;

    console.log('[StudentRegister] Saving skills/experiences/projects before resume step', {
      skills: selectedSkills,
      experiences,
      projects,
    });

    dispatch(setSkills(selectedSkills));
    dispatch(setExperiences(experiences));
    dispatch(setProjects(projects));

    setStep(4);
  };


  const handleCompleteRegistration = async () => {
    if (registrationStatus === "loading") return;

    if (!resumes || resumes.length === 0) {
      alert("Please upload your resume before completing registration.");
      return;
    }

    try {
      console.log('[StudentRegister] Dispatching completeStudentRegistration');
      await dispatch(completeStudentRegistration()).unwrap();
      setShowVerificationModal(true);
      alert('Registration submitted! Please verify your email to complete registration.');
    } catch (error: any) {
      setShowVerificationModal(false);
      alert(
        typeof error === "string" ? error : "Failed to complete registration."
      );
    }
  };

  const handleModalClose = () => {
    setShowVerificationModal(false);
  };

  const handleVerificationSuccess = () => {
    // Set email as verified in store
    dispatch(setEmailVerified());
    // Reset form data after successful registration
    dispatch(resetRegistrationState());
    // Navigate to home after modal closes
    navigate('/');
  };

  return (
    <div className="sr-root">
      {/* Top heading area */}
      <header className="sr-header">
        <div className="sr-logo-circle">
          <span>🎓</span>
        </div>
        <div className="sr-header-text">
          <h1>Student Registration</h1>
          <p>Complete your profile to start applying for internships.</p>
        </div>
      </header>

      {/* Stepper row */}
      <div className="sr-stepper">
        {[
          { id: 1, label: "Personal" },
          { id: 2, label: "Education" },
          { id: 3, label: "Skills" },
          { id: 4, label: "Resume" },
        ].map((s, index, arr) => (
          <div
            key={s.id}
            className={`sr-step ${step >= s.id ? "active" : ""}`}
          >
            <div className="sr-step-circle">{s.id}</div>
            <span>{s.label}</span>
            {index !== arr.length - 1 && (
              <div className="sr-step-line" />
            )}
          </div>
        ))}
      </div>

      {/* Main white card */}
      <div className="sr-card">

        {step === 1 && (
          <PersonalDetailsStep
            personalInfo={personalInfo}
            onFormChange={handleChange}
            onPersonalInfoChange={handlePersonalInfoChange}
            onNext={handleNextStep1}
          />
        )}

        {step === 2 && (
          <EducationDetailsStep
            educationInfo={educationInfo}
            newEducation={newEducation}
            onEducationChange={handleEducationChange}
            onAddEducation={handleAddEducation}
            onRemoveEducation={handleRemoveEducation}
            onPrevious={() => setStep(1)}
            onNext={handleNextStep2}
          />
        )}

        {step === 3 && (
          <SkillsExperienceStep
            selectedSkills={selectedSkills}
            experiences={experiences}
            projects={projects}
            newExperience={newExperience}
            newProject={newProject}
            currentTechnology={currentTechnology}
            searchTerm={searchTerm}
            selectedSkillId={selectedSkillId}
            onSearchTermChange={(term) => setSearchTerm(term)}
            onSkillSelect={handleSkillSelect}
            onRemoveSkill={handleRemoveSkill}
            onSkillProficiencyChange={handleSkillProficiencyChange}
            onExperienceChange={handleExperienceChange}
            onAddExperience={handleAddExperience}
            onRemoveExperience={handleRemoveExperience}
            onProjectChange={handleProjectChange}
            onCurrentTechnologyChange={(tech) => setCurrentTechnology(tech)}
            onAddTechnology={handleAddTechnology}
            onRemoveTechnology={handleRemoveTechnology}
            onAddProject={handleAddProject}
            onRemoveProject={handleRemoveProject}
            onPrevious={() => setStep(2)}
            onNext={handleNextStep3}
          />
        )}

        {step === 4 && (
          <ResumeStep
            personalInfo={personalInfo}
            educationInfo={educationInfo}
            skillsInfo={{
              skills: selectedSkills,
              experiences,
              projects,
            }}
            onPrevious={() => setStep(3)}
            onComplete={handleCompleteRegistration}
          />
        )}
      </div>
      <EmailVerificationModal
        email={personalInfo.email}
        isOpen={showVerificationModal}
        onClose={handleModalClose}
        onVerificationSuccess={handleVerificationSuccess}
      />
    </div>
  );
};

export default StudentRegister;