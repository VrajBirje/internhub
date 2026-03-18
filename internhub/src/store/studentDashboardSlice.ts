import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import { RootState } from './index';

const BACKEND_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

// Interfaces based on API responses
export interface EducationItem {
  _id: string;
  educationType: string;
  institutionName: string;
  courseName: string;
  startYear: number;
  endYear?: number;
  isCurrentlyStudying: boolean;
  currentYear?: number;
  scoreType?: string;
  scoreValue?: string;
  boardOrUniversity?: string;
  location?: string;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface SkillItem {
  _id: string;
  name: string;
  category?: string;
  proficiencyLevel: string;
}

export interface ExperienceItem {
  _id: string;
  title: string;
  companyName?: string;
  description?: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
}

export interface ProjectItem {
  _id: string;
  projectName: string;
  description?: string;
  startDate?: string;
  endDate?: string;
  projectUrl?: string;
  technologies: string[];
}

export interface ResumeItem {
  _id: string;
  resumeFile: string;
  uploadDate: string;
  isDefault: boolean;
}

export interface StudentProfile {
  _id: string;
  user: {
    _id: string;
    username: string;
    email: string;
    userType: string;
    isActive: boolean;
    emailVerified: boolean;
    createdAt: string;
    updatedAt: string;
    lastLogin?: string;
  };
  sapId: string;
  firstName: string;
  lastName: string;
  linkedin: string;
  github: string;
  dateOfBirth: string;
  gender: string;
  phoneNumber: string;
  alternateEmail?: string;
  profilePicture?: string;
  education: EducationItem[];
  skills: SkillItem[];
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  resumes: ResumeItem[];
  registrationStep: number;
  profileCompletion: number;
  isRegistrationComplete: boolean;
  savedInternships: any[];
  createdAt: string;
  updatedAt: string;
}

export interface StudentDashboardState {
  profile: StudentProfile | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

// Initial state
const initialState: StudentDashboardState = {
  profile: null,
  status: 'idle',
  error: null,
};

// Helper to get auth token
const getAuthToken = (getState: () => RootState): string | null => {
  return getState().auth.token;
};

// Thunks
export const fetchStudentProfile = createAsyncThunk<
  StudentProfile,
  void,
  { state: RootState }
>('studentDashboard/fetchProfile', async (_, thunkApi) => {
  const token = getAuthToken(thunkApi.getState);
  if (!token) throw new Error('No auth token');

  const response = await axios.get(`${BACKEND_URL}/api/students/profile`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data;
});

export const updateStudentProfile = createAsyncThunk<
  StudentProfile,
  Partial<Pick<StudentProfile, 'firstName' | 'lastName' | 'phoneNumber' | 'alternateEmail'>>,
  { state: RootState }
>('studentDashboard/updateProfile', async (updates, thunkApi) => {
  const token = getAuthToken(thunkApi.getState);
  if (!token) throw new Error('No auth token');

  const response = await axios.put(
    `${BACKEND_URL}/api/students/profile`,
    updates,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data.data;
});

export const fetchEducation = createAsyncThunk<
  EducationItem[],
  void,
  { state: RootState }
>('studentDashboard/fetchEducation', async (_, thunkApi) => {
  const token = getAuthToken(thunkApi.getState);
  if (!token) throw new Error('No auth token');

  const response = await axios.get(`${BACKEND_URL}/api/students/education`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data;
});

export const addEducation = createAsyncThunk<
  EducationItem[],
  Omit<EducationItem, '_id' | 'createdAt' | 'updatedAt'>,
  { state: RootState }
>('studentDashboard/addEducation', async (education, thunkApi) => {
  const token = getAuthToken(thunkApi.getState);
  if (!token) throw new Error('No auth token');

  const response = await axios.post(
    `${BACKEND_URL}/api/students/education`,
    education,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data.data;
});

export const updateEducation = createAsyncThunk<
  EducationItem[],
  { id: string; updates: Partial<EducationItem> },
  { state: RootState }
>('studentDashboard/updateEducation', async ({ id, updates }, thunkApi) => {
  const token = getAuthToken(thunkApi.getState);
  if (!token) throw new Error('No auth token');

  const response = await axios.put(
    `${BACKEND_URL}/api/students/education/${id}`,
    updates,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data.data;
});

export const deleteEducation = createAsyncThunk<
  string,
  string,
  { state: RootState }
>('studentDashboard/deleteEducation', async (id, thunkApi) => {
  const token = getAuthToken(thunkApi.getState);
  if (!token) throw new Error('No auth token');

  await axios.delete(`${BACKEND_URL}/api/students/education/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return id;
});

export const fetchSkills = createAsyncThunk<
  SkillItem[],
  void,
  { state: RootState }
>('studentDashboard/fetchSkills', async (_, thunkApi) => {
  const token = getAuthToken(thunkApi.getState);
  if (!token) throw new Error('No auth token');

  const response = await axios.get(`${BACKEND_URL}/api/students/skills`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data;
});

export const addSkill = createAsyncThunk<
  SkillItem[],
  Omit<SkillItem, '_id'>,
  { state: RootState }
>('studentDashboard/addSkill', async (skill, thunkApi) => {
  const token = getAuthToken(thunkApi.getState);
  if (!token) throw new Error('No auth token');

  const response = await axios.post(
    `${BACKEND_URL}/api/students/skills`,
    skill,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data.data;
});

export const deleteSkill = createAsyncThunk<
  string,
  string,
  { state: RootState }
>('studentDashboard/deleteSkill', async (id, thunkApi) => {
  const token = getAuthToken(thunkApi.getState);
  if (!token) throw new Error('No auth token');

  await axios.delete(`${BACKEND_URL}/api/students/skills/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return id;
});

export const fetchExperiences = createAsyncThunk<
  ExperienceItem[],
  void,
  { state: RootState }
>('studentDashboard/fetchExperiences', async (_, thunkApi) => {
  const token = getAuthToken(thunkApi.getState);
  if (!token) throw new Error('No auth token');

  const response = await axios.get(`${BACKEND_URL}/api/students/experience`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data;
});

export const addExperience = createAsyncThunk<
  ExperienceItem[],
  Omit<ExperienceItem, '_id'>,
  { state: RootState }
>('studentDashboard/addExperience', async (experience, thunkApi) => {
  const token = getAuthToken(thunkApi.getState);
  if (!token) throw new Error('No auth token');

  const response = await axios.post(
    `${BACKEND_URL}/api/students/experience`,
    experience,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data.data;
});

export const updateExperience = createAsyncThunk<
  ExperienceItem[],
  { id: string; updates: Partial<ExperienceItem> },
  { state: RootState }
>('studentDashboard/updateExperience', async ({ id, updates }, thunkApi) => {
  const token = getAuthToken(thunkApi.getState);
  if (!token) throw new Error('No auth token');

  const response = await axios.put(
    `${BACKEND_URL}/api/students/experience/${id}`,
    updates,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data.data;
});

export const deleteExperience = createAsyncThunk<
  string,
  string,
  { state: RootState }
>('studentDashboard/deleteExperience', async (id, thunkApi) => {
  const token = getAuthToken(thunkApi.getState);
  if (!token) throw new Error('No auth token');

  await axios.delete(`${BACKEND_URL}/api/students/experience/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return id;
});

export const fetchProjects = createAsyncThunk<
  ProjectItem[],
  void,
  { state: RootState }
>('studentDashboard/fetchProjects', async (_, thunkApi) => {
  const token = getAuthToken(thunkApi.getState);
  if (!token) throw new Error('No auth token');

  const response = await axios.get(`${BACKEND_URL}/api/students/projects`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data;
});

export const addProject = createAsyncThunk<
  ProjectItem[],
  Omit<ProjectItem, '_id'>,
  { state: RootState }
>('studentDashboard/addProject', async (project, thunkApi) => {
  const token = getAuthToken(thunkApi.getState);
  if (!token) throw new Error('No auth token');

  const response = await axios.post(
    `${BACKEND_URL}/api/students/projects`,
    project,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data.data;
});

export const updateProject = createAsyncThunk<
  ProjectItem[],
  { id: string; updates: Partial<ProjectItem> },
  { state: RootState }
>('studentDashboard/updateProject', async ({ id, updates }, thunkApi) => {
  const token = getAuthToken(thunkApi.getState);
  if (!token) throw new Error('No auth token');

  const response = await axios.put(
    `${BACKEND_URL}/api/students/projects/${id}`,
    updates,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data.data;
});

export const deleteProject = createAsyncThunk<
  string,
  string,
  { state: RootState }
>('studentDashboard/deleteProject', async (id, thunkApi) => {
  const token = getAuthToken(thunkApi.getState);
  if (!token) throw new Error('No auth token');

  await axios.delete(`${BACKEND_URL}/api/students/projects/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return id;
});

export const fetchResumes = createAsyncThunk<
  ResumeItem[],
  void,
  { state: RootState }
>('studentDashboard/fetchResumes', async (_, thunkApi) => {
  const token = getAuthToken(thunkApi.getState);
  if (!token) throw new Error('No auth token');

  const response = await axios.get(`${BACKEND_URL}/api/students/resumes`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data;
});

export const uploadResume = createAsyncThunk<
  ResumeItem[],
  { url: string },
  { state: RootState }
>('studentDashboard/uploadResume', async ({ url }, thunkApi) => {
  const token = getAuthToken(thunkApi.getState);
  if (!token) throw new Error('No auth token');

  const response = await axios.post(
    `${BACKEND_URL}/api/students/resumes`,
    { url },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data.data;
});

export const setDefaultResume = createAsyncThunk<
  void,
  string,
  { state: RootState }
>('studentDashboard/setDefaultResume', async (id, thunkApi) => {
  const token = getAuthToken(thunkApi.getState);
  if (!token) throw new Error('No auth token');

  await axios.put(
    `${BACKEND_URL}/api/students/resumes/${id}/default`,
    {},
    { headers: { Authorization: `Bearer ${token}` } }
  );
});

export const deleteResume = createAsyncThunk<
  string,
  string,
  { state: RootState }
>('studentDashboard/deleteResume', async (id, thunkApi) => {
  const token = getAuthToken(thunkApi.getState);
  if (!token) throw new Error('No auth token');

  await axios.delete(`${BACKEND_URL}/api/students/resumes/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return id;
});

// Slice
const studentDashboardSlice = createSlice({
  name: 'studentDashboard',
  initialState,
  reducers: {
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Profile
      .addCase(fetchStudentProfile.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchStudentProfile.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.profile = action.payload;
      })
      .addCase(fetchStudentProfile.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Failed to fetch profile';
      })
      // Update Profile
      .addCase(updateStudentProfile.fulfilled, (state, action) => {
        if (state.profile) {
          state.profile = { ...state.profile, ...action.payload };
        }
      })
      // Education
      .addCase(fetchEducation.fulfilled, (state, action) => {
        if (state.profile) {
          state.profile.education = action.payload;
        }
      })
      .addCase(addEducation.fulfilled, (state, action) => {
        if (state.profile) {
          state.profile.education = action.payload;
        }
      })
      .addCase(updateEducation.fulfilled, (state, action) => {
        if (state.profile) {
          state.profile.education = action.payload;
        }
      })
      .addCase(deleteEducation.fulfilled, (state, action) => {
        if (state.profile) {
          state.profile.education = state.profile.education.filter(
            (edu) => edu._id !== action.payload
          );
        }
      })
      // Skills
      .addCase(fetchSkills.fulfilled, (state, action) => {
        if (state.profile) {
          state.profile.skills = action.payload;
        }
      })
      .addCase(addSkill.fulfilled, (state, action) => {
        if (state.profile) {
          state.profile.skills = action.payload;
        }
      })
      .addCase(deleteSkill.fulfilled, (state, action) => {
        if (state.profile) {
          state.profile.skills = state.profile.skills.filter(
            (skill) => skill._id !== action.payload
          );
        }
      })
      // Experiences
      .addCase(fetchExperiences.fulfilled, (state, action) => {
        if (state.profile) {
          state.profile.experiences = action.payload;
        }
      })
      .addCase(addExperience.fulfilled, (state, action) => {
        if (state.profile) {
          state.profile.experiences = action.payload;
        }
      })
      .addCase(updateExperience.fulfilled, (state, action) => {
        if (state.profile) {
          state.profile.experiences = action.payload;
        }
      })
      .addCase(deleteExperience.fulfilled, (state, action) => {
        if (state.profile) {
          state.profile.experiences = state.profile.experiences.filter(
            (exp) => exp._id !== action.payload
          );
        }
      })
      // Projects
      .addCase(fetchProjects.fulfilled, (state, action) => {
        if (state.profile) {
          state.profile.projects = action.payload;
        }
      })
      .addCase(addProject.fulfilled, (state, action) => {
        if (state.profile) {
          state.profile.projects = action.payload;
        }
      })
      .addCase(updateProject.fulfilled, (state, action) => {
        if (state.profile) {
          state.profile.projects = action.payload;
        }
      })
      .addCase(deleteProject.fulfilled, (state, action) => {
        if (state.profile) {
          state.profile.projects = state.profile.projects.filter(
            (proj) => proj._id !== action.payload
          );
        }
      })
      // Resumes
      .addCase(fetchResumes.fulfilled, (state, action) => {
        if (state.profile) {
          state.profile.resumes = action.payload;
        }
      })
      .addCase(uploadResume.fulfilled, (state, action) => {
        if (state.profile) {
          state.profile.resumes = action.payload;
        }
      })
      .addCase(setDefaultResume.fulfilled, (state) => {
        // Optionally refetch resumes or update locally
      })
      .addCase(deleteResume.fulfilled, (state, action) => {
        if (state.profile) {
          state.profile.resumes = state.profile.resumes.filter(
            (resume) => resume._id !== action.payload
          );
        }
      });
  },
});

export const { clearError } = studentDashboardSlice.actions;
export default studentDashboardSlice.reducer;