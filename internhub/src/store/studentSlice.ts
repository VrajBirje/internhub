import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';

export interface SkillItem {
  name: string;
  category: string;
  proficiencyLevel: string;
}

export interface ExperienceItem {
  title: string;
  companyName: string;
  description: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
}

export interface ProjectItem {
  projectName: string;
  description: string;
  startDate: string;
  endDate: string;
  technologies: string[];
  projectUrl: string;
}

export interface PersonalInfo {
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

export interface EducationInfo {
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

export interface ResumeItem {
    resumeFile: string;
  uploadDate: string;
  isDefault: boolean;
}

export interface StudentRegistrationState {
  personalInfo: PersonalInfo;
  education: EducationInfo[];
  skills: SkillItem[];
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  resumes: ResumeItem[];
  uploadedResumeUrl?: string | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  isRegistered: boolean;
  registeredEmail: string | null;
}

const initialState: StudentRegistrationState = {
  personalInfo: {
    username: '',
    email: '',
    password: '',
    sapId: '',
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    phoneNumber: '',
    alternateEmail: '',
    profilePicture: '',
    linkedin: '',
    github: '',
  },
  education: [],
  skills: [],
  experiences: [],
  projects: [],
  resumes: [],
  uploadedResumeUrl: null,
  status: 'idle',
  error: null,
  isRegistered: false,
  registeredEmail: null,
};

const BACKEND_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

export const completeStudentRegistration = createAsyncThunk<
  any,
  void,
  { state: { studentRegistration: StudentRegistrationState } }
>('student/completeRegistration', async (_arg, thunkApi) => {
  const state = thunkApi.getState().studentRegistration;

  const educationPayload = [...state.education]
    .map((edu) => ({
      educationType: edu.educationType,
      institutionName: edu.institutionName,
      courseName: edu.courseName,
      startYear: edu.startYear,
      endYear: edu.endYear,
      isCurrentlyStudying: edu.isCurrentlyStudying,
      currentYear: edu.currentYear,
      currentSemester: edu.semester,
      scoreType: edu.scoreType,
      scoreValue: edu.scoreValue,
      boardOrUniversity: edu.boardOrUniversity,
      branch: edu.branch,
      location: edu.location,
      displayOrder: edu.displayOrder,
    }))
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));

  const payload = {
    username: state.personalInfo.username,
    email: state.personalInfo.email,
    password: state.personalInfo.password,
    sapId: state.personalInfo.sapId,
    firstName: state.personalInfo.firstName,
    lastName: state.personalInfo.lastName,
    linkedin: state.personalInfo.linkedin,
    github: state.personalInfo.github,
    dateOfBirth: state.personalInfo.dateOfBirth,
    gender: state.personalInfo.gender,
    phoneNumber: state.personalInfo.phoneNumber,
    alternateEmail: state.personalInfo.alternateEmail || undefined,
    profilePicture: state.personalInfo.profilePicture || undefined,
    education: educationPayload,
    skills: state.skills,
    experiences: state.experiences,
    projects: state.projects,
    resumes:
      state.resumes.length > 0
        ? state.resumes.map((r) => ({
            resumeFile: r.resumeFile,
            uploadDate: r.uploadDate,
            isDefault: r.isDefault,
          }))
        : undefined,
  };

  try {
    console.log('[studentSlice] Sending registration payload:', payload);
    const response = await axios.post(
      `${BACKEND_URL}/api/auth/register/complete`,
      payload,
      {
        headers: { 'Content-Type': 'application/json' },
      },
    );

    console.log('[studentSlice] Registration response:', response.data);
    return response.data;
  } catch (err: any) {
    console.error('[studentSlice] Registration error:', err?.response?.data || err);
    return thunkApi.rejectWithValue(
      err.response?.data?.message ||
        err.response?.data?.error ||
        'Failed to complete registration',
    );
  }
});

// Helper function to persist state to localStorage
const persistToLocalStorage = (state: StudentRegistrationState) => {
  try {
    const stateToSave = {
      personalInfo: state.personalInfo,
      education: state.education,
      skills: state.skills,
      experiences: state.experiences,
      projects: state.projects,
      resumes: state.resumes,
      uploadedResumeUrl: state.uploadedResumeUrl,
      isRegistered: state.isRegistered,
      registeredEmail: state.registeredEmail,
    };
    localStorage.setItem('studentRegistration', JSON.stringify(stateToSave));
  } catch (error) {
    console.error('Failed to persist registration state:', error);
  }
};

const studentSlice = createSlice({
  name: 'studentRegistration',
  initialState,
  reducers: {
    updatePersonalField(
      state,
      action: PayloadAction<{ field: keyof PersonalInfo; value: string }>,
    ) {
      const { field, value } = action.payload;
      state.personalInfo[field] = value;
      persistToLocalStorage(state);
    },
    setPersonalInfo(state, action: PayloadAction<PersonalInfo>) {
      state.personalInfo = action.payload;
      persistToLocalStorage(state);
    },
    setEducation(state, action: PayloadAction<EducationInfo[]>) {
      state.education = action.payload;
      persistToLocalStorage(state);
    },
    setSkills(state, action: PayloadAction<SkillItem[]>) {
      state.skills = action.payload;
      persistToLocalStorage(state);
    },
    setExperiences(state, action: PayloadAction<ExperienceItem[]>) {
      state.experiences = action.payload;
      persistToLocalStorage(state);
    },
    setProjects(state, action: PayloadAction<ProjectItem[]>) {
      state.projects = action.payload;
      persistToLocalStorage(state);
    },
    setResume(
      state,
      action: PayloadAction<{ url: string }>,
    ) {
      const item: ResumeItem = {
        resumeFile: action.payload.url,
        uploadDate: new Date().toISOString(),
        isDefault: true,
      };
      state.resumes = [item];
      state.uploadedResumeUrl = action.payload.url;
      persistToLocalStorage(state);
    },
    resetRegistrationState(state) {
      try {
        localStorage.removeItem('studentRegistration');
        localStorage.removeItem('studentRegistered');
        localStorage.removeItem('studentRegisteredEmail');
      } catch {
        // ignore storage errors
      }
      Object.assign(state, initialState);
    },
    hydrateRegistrationFromLocalStorage(state) {
      try {
        const stored = localStorage.getItem('studentRegistration');
        if (stored) {
          const parsed = JSON.parse(stored) as Partial<StudentRegistrationState>;
          Object.assign(state, parsed);
        }
      } catch {
        // ignore
      }
    },
    setRegisteredFromStorage(state) {
      try {
        const stored = localStorage.getItem('studentRegistration');
        if (stored) {
          const parsed = JSON.parse(stored) as Partial<StudentRegistrationState>;
          state.isRegistered = parsed.isRegistered || false;
          state.registeredEmail = parsed.registeredEmail || null;
        }
      } catch {
        // ignore
      }
    },
    setEmailVerified(state) {
      state.isRegistered = true;
      state.registeredEmail = state.personalInfo.email;
      persistToLocalStorage(state);
    },
    setLogout(state) {
      try {
        localStorage.removeItem('studentRegistration');
        localStorage.removeItem('studentRegistered');
        localStorage.removeItem('studentRegisteredEmail');
      } catch {
        // ignore storage errors
      }
      Object.assign(state, initialState);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(completeStudentRegistration.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(completeStudentRegistration.fulfilled, () => {
        // isRegistered will be set only after email verification in the modal
      })
      .addCase(completeStudentRegistration.rejected, (state, action) => {
        state.status = 'failed';
        state.error =
          (action.payload as string) ||
          action.error.message ||
          'Failed to complete registration';
      });
  },
});

export const {
  updatePersonalField,
  setPersonalInfo,
  setEducation,
  setSkills,
  setExperiences,
  setProjects,
  setResume,
  resetRegistrationState,
  hydrateRegistrationFromLocalStorage,
  setRegisteredFromStorage,
  setEmailVerified,
  setLogout,
} = studentSlice.actions;

export default studentSlice.reducer;

