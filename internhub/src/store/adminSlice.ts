// store/adminSlice.ts
import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import type { RootState } from './index';

// Types
export interface DashboardStats {
  totalStudents: number;
  totalCompanies: number;
  verifiedCompanies: number;
  pendingCompanies: number;
  totalInternships: number;
  pendingInternships: number;
  approvedInternships: number;
  totalUsers: number;
  activeUsers: number;
}

export interface User {
  _id: string;
  username: string;
  email: string;
  userType: 'student' | 'company' | 'superadmin';
  isActive: boolean;
  emailVerified: boolean;
  createdAt: string;
  lastLogin?: string;
}

export interface Student {
  _id: string;
  user?: {
    _id: string;
    username: string;
    email: string;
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
  education: Education[];
  skills: Skill[];
  experiences: Experience[];
  projects: Project[];
  resumes: Resume[];
  registrationStep: number;
  profileCompletion: number;
  isRegistrationComplete: boolean;
  savedInternships: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Company {
  _id: string;
  user: {
    _id: string;
    username: string;
    email: string;
  };
  companyName: string;
  description: string;
  industry: string;
  websiteUrl: string;
  foundedYear: number;
  companySize: string;
  logoUrl: string;
  addresses: Address[];
  contacts: Contact[];
  isVerified: boolean;
  registrationStep: number;
  profileCompletion: number;
  createdAt: string;
  updatedAt: string;
}

// Update Internship interface to match backend response
export interface Internship {
  _id: string;
  title: string;
  company: {
    _id: string;
    companyName: string;
    user: {
      _id: string;
      email: string;
    };
  };
  description: string;
  locationType: 'Remote' | 'Onsite' | 'Hybrid';
  location?: string;
  category: string;
  skills: string[];
  duration: string;
  stipend: {
    amount: number;
    currency: string;
    isPaid: boolean;
  };
  applicationDeadline: string;
  startDate: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt: string;
  
  // New fields from backend response
  skills_required?: string[];
  responsibilities?: string[];
  perks?: string[];
  number_of_openings?: number;
  questions?: any[];
  is_active?: boolean;
  views_count?: number;
  applications_count?: number;
  approval_status?: 'Pending' | 'Approved' | 'Rejected';
  created_by?: any;
  company_id?: any;
  category_id?: any;
}

interface Education {
  _id: string;
  educationType: string;
  institutionName: string;
  courseName: string;
  startYear: number;
  endYear: number;
  isCurrentlyStudying: boolean;
  scoreType: string;
  scoreValue: number;
  boardOrUniversity: string;
  location: string;
}

interface Skill {
  _id: string;
  name: string;
  category: string;
  proficiencyLevel: string;
}

interface Experience {
  _id: string;
  title: string;
  companyName: string;
  description: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
}

interface Project {
  _id: string;
  projectName: string;
  description: string;
  startDate: string;
  endDate: string;
  projectUrl: string;
  technologies: string[];
}

interface Resume {
  _id: string;
  resumeFile: string;
  uploadDate: string;
  isDefault: boolean;
}

interface Address {
  _id: string;
  addressType: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  isPrimary: boolean;
}

interface Contact {
  _id: string;
  contactName: string;
  designation: string;
  email: string;
  phoneNumber: string;
  isPrimary: boolean;
}

interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  totalPages: number;
}

interface AdminState {
  // Dashboard
  stats: DashboardStats | null;
  statsLoading: boolean;
  statsError: string | null;
  
  // Users
  users: User[];
  usersLoading: boolean;
  usersError: string | null;
  usersPagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  
  // Students
  students: Student[];
  studentsLoading: boolean;
  studentsError: string | null;
  studentsPagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  selectedStudent: Student | null;
  
  // Companies
  companies: Company[];
  companiesLoading: boolean;
  companiesError: string | null;
  companiesPagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  pendingCompanies: Company[];
  pendingCompaniesLoading: boolean;
  selectedCompany: Company | null;
  
  // Internships
  internships: Internship[];
  internshipsLoading: boolean;
  internshipsError: string | null;
  internshipsPagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  pendingInternships: Internship[];
  pendingInternshipsLoading: boolean;
  selectedInternship: Internship | null;
  
  // Common
  loading: boolean;
  error: string | null;
  successMessage: string | null;
}

const initialState: AdminState = {
  // Dashboard
  stats: null,
  statsLoading: false,
  statsError: null,
  
  // Users
  users: [],
  usersLoading: false,
  usersError: null,
  usersPagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
  
  // Students
  students: [],
  studentsLoading: false,
  studentsError: null,
  studentsPagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
  selectedStudent: null,
  
  // Companies
  companies: [],
  companiesLoading: false,
  companiesError: null,
  companiesPagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
  pendingCompanies: [],
  pendingCompaniesLoading: false,
  selectedCompany: null,
  
  // Internships
  internships: [],
  internshipsLoading: false,
  internshipsError: null,
  internshipsPagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
  pendingInternships: [],
  pendingInternshipsLoading: false,
  selectedInternship: null,
  
  // Common
  loading: false,
  error: null,
  successMessage: null,
};

const BACKEND_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

// Helper function to transform backend internship data to frontend format
const transformInternshipData = (internship: any): Internship => {
  return {
    _id: internship._id,
    title: internship.title,
    company: {
      _id: internship.company_id?._id || internship.company?._id || '',
      companyName: internship.company_id?.companyName || internship.company?.companyName || 'Unknown Company',
      user: {
        _id: internship.created_by?._id || internship.created_by || '',
        email: internship.created_by?.email || 'unknown@email.com'
      }
    },
    description: internship.description,
    locationType: internship.location?.location_type || 'Remote',
    location: internship.location?.address 
      ? `${internship.location.address.city || ''}, ${internship.location.address.state || ''}`
      : 'Not specified',
    category: internship.category_id?.category_name || 'Uncategorized',
    skills: internship.skills_required || internship.skills || [],
    duration: `${internship.duration?.duration_value || 0} ${internship.duration?.duration_unit || 'Months'}`,
    stipend: {
      amount: internship.stipend?.min_amount || 0,
      currency: internship.stipend?.currency || 'INR',
      isPaid: internship.stipend?.is_paid || false
    },
    applicationDeadline: internship.application_deadline,
    startDate: internship.duration?.fixed_start_date || new Date().toISOString(),
    status: internship.approval_status?.toLowerCase() as 'pending' | 'approved' | 'rejected' || 'pending',
    createdAt: internship.createdAt,
    updatedAt: internship.updatedAt,
    
    // Keep backend fields for reference
    skills_required: internship.skills_required,
    responsibilities: internship.responsibilities,
    perks: internship.perks,
    number_of_openings: internship.number_of_openings,
    questions: internship.questions,
    is_active: internship.is_active,
    views_count: internship.views_count,
    applications_count: internship.applications_count,
    approval_status: internship.approval_status,
    created_by: internship.created_by,
    company_id: internship.company_id,
    category_id: internship.category_id
  };
};

// Thunks
export const fetchDashboardStats = createAsyncThunk(
  'admin/fetchDashboardStats',
  async (_, thunkApi) => {
    try {
      const state = thunkApi.getState() as RootState;
      const token = state.auth.token;
      
      const response = await axios.get(`${BACKEND_URL}/api/admin/dashboard/stats`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data.data;
    } catch (error: any) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message || 'Failed to fetch dashboard stats'
      );
    }
  }
);

export const fetchUsers = createAsyncThunk(
  'admin/fetchUsers',
  async ({ page = 1, limit = 10 }: { page?: number; limit?: number }, thunkApi) => {
    try {
      const state = thunkApi.getState() as RootState;
      const token = state.auth.token;
      
      const response = await axios.get(
        `${BACKEND_URL}/api/admin/users?page=${page}&limit=${limit}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data;
    } catch (error: any) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message || 'Failed to fetch users'
      );
    }
  }
);

export const toggleUserStatus = createAsyncThunk(
  'admin/toggleUserStatus',
  async (userId: string, thunkApi) => {
    try {
      const state = thunkApi.getState() as RootState;
      const token = state.auth.token;
      
      const response = await axios.put(
        `${BACKEND_URL}/api/admin/users/${userId}/toggle-status`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return { userId, data: response.data.data };
    } catch (error: any) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message || 'Failed to toggle user status'
      );
    }
  }
);

export const fetchStudents = createAsyncThunk(
  'admin/fetchStudents',
  async ({ page = 1, limit = 10 }: { page?: number; limit?: number }, thunkApi) => {
    try {
      const state = thunkApi.getState() as RootState;
      const token = state.auth.token;
      
      const response = await axios.get(
        `${BACKEND_URL}/api/admin/students?page=${page}&limit=${limit}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data;
    } catch (error: any) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message || 'Failed to fetch students'
      );
    }
  }
);

export const fetchStudentById = createAsyncThunk(
  'admin/fetchStudentById',
  async (studentId: string, thunkApi) => {
    try {
      const state = thunkApi.getState() as RootState;
      const token = state.auth.token;
      
      const response = await axios.get(
        `${BACKEND_URL}/api/admin/students/${studentId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data.data;
    } catch (error: any) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message || 'Failed to fetch student details'
      );
    }
  }
);

export const updateStudent = createAsyncThunk(
  'admin/updateStudent',
  async ({ studentId, data }: { studentId: string; data: any }, thunkApi) => {
    try {
      const state = thunkApi.getState() as RootState;
      const token = state.auth.token;
      
      const response = await axios.put(
        `${BACKEND_URL}/api/admin/students/${studentId}`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );
      return response.data.data;
    } catch (error: any) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message || 'Failed to update student'
      );
    }
  }
);

export const fetchCompanies = createAsyncThunk(
  'admin/fetchCompanies',
  async ({ page = 1, limit = 10 }: { page?: number; limit?: number }, thunkApi) => {
    try {
      const state = thunkApi.getState() as RootState;
      const token = state.auth.token;
      
      const response = await axios.get(
        `${BACKEND_URL}/api/admin/companies?page=${page}&limit=${limit}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data;
    } catch (error: any) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message || 'Failed to fetch companies'
      );
    }
  }
);

export const fetchPendingCompanies = createAsyncThunk(
  'admin/fetchPendingCompanies',
  async ({ page = 1, limit = 10 }: { page?: number; limit?: number }, thunkApi) => {
    try {
      const state = thunkApi.getState() as RootState;
      const token = state.auth.token;
      
      const response = await axios.get(
        `${BACKEND_URL}/api/admin/companies/pending?page=${page}&limit=${limit}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data.data;
    } catch (error: any) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message || 'Failed to fetch pending companies'
      );
    }
  }
);

export const verifyCompany = createAsyncThunk(
  'admin/verifyCompany',
  async (companyId: string, thunkApi) => {
    try {
      const state = thunkApi.getState() as RootState;
      const token = state.auth.token;
      
      const response = await axios.put(
        `${BACKEND_URL}/api/admin/companies/${companyId}/verify`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return { companyId, data: response.data.data };
    } catch (error: any) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message || 'Failed to verify company'
      );
    }
  }
);

export const rejectCompany = createAsyncThunk(
  'admin/rejectCompany',
  async (companyId: string, thunkApi) => {
    try {
      const state = thunkApi.getState() as RootState;
      const token = state.auth.token;
      
      const response = await axios.put(
        `${BACKEND_URL}/api/admin/companies/${companyId}/reject`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return { companyId, data: response.data.data };
    } catch (error: any) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message || 'Failed to reject company'
      );
    }
  }
);

export const fetchCompanyById = createAsyncThunk(
  'admin/fetchCompanyById',
  async (companyId: string, thunkApi) => {
    try {
      const state = thunkApi.getState() as RootState;
      const token = state.auth.token;
      
      const response = await axios.get(
        `${BACKEND_URL}/api/companies/profile/superadmin/${companyId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data.data;
    } catch (error: any) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message || 'Failed to fetch company details'
      );
    }
  }
);

// Updated internship thunks to match your API endpoints
export const fetchPendingInternships = createAsyncThunk(
  'admin/fetchPendingInternships',
  async ({ page = 1, limit = 10 }: { page?: number; limit?: number }, thunkApi) => {
    try {
      const state = thunkApi.getState() as RootState;
      const token = state.auth.token;
      console.log("token", token);
      const response = await axios.get(
        `${BACKEND_URL}/api/admin/internships/pending?page=${page}&limit=${limit}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      
      // Transform the backend data to match frontend format
      const transformedInternships = response.data.data.internships.map(transformInternshipData);
      
      return {
        data: {
          internships: transformedInternships,
          total: response.data.data.total,
          page: response.data.data.page,
          totalPages: response.data.data.totalPages,
          limit
        }
      };
    } catch (error: any) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message || 'Failed to fetch pending internships'
      );
    }
  }
);

// Fetch all internships (not just pending)
export const fetchAllInternships = createAsyncThunk(
  'admin/fetchAllInternships',
  async ({ 
    page = 1, 
    limit = 10,
    search = '',
    locationType = '',
    isPaid = ''
  }: { 
    page?: number; 
    limit?: number;
    search?: string;
    locationType?: string;
    isPaid?: string;
  }, thunkApi) => {
    try {
      const state = thunkApi.getState() as RootState;
      const token = state.auth.token;
      
      // Build query parameters
      let url = `${BACKEND_URL}/api/internships?page=${page}&limit=${limit}`;
      
      if (locationType) {
        url += `&locationType=${locationType}`;
      }
      if (isPaid) {
        url += `&isPaid=${isPaid}`;
      }
      
      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      // Transform the backend data to match frontend format
      const transformedInternships = response.data.data.internships.map(transformInternshipData);
      
      return {
        data: {
          internships: transformedInternships,
          total: response.data.data.total,
          page: response.data.data.page,
          totalPages: response.data.data.totalPages,
          limit
        }
      };
    } catch (error: any) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message || 'Failed to fetch internships'
      );
    }
  }
);

// Search internships
export const searchInternships = createAsyncThunk(
  'admin/searchInternships',
  async ({ 
    query = '',
    page = 1, 
    limit = 10,
    locationType = ''
  }: { 
    query?: string;
    page?: number; 
    limit?: number;
    locationType?: string;
  }, thunkApi) => {
    try {
      const state = thunkApi.getState() as RootState;
      const token = state.auth.token;
      
      // Build query parameters
      let url = `${BACKEND_URL}/api/internships/search?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}`;
      
      if (locationType) {
        url += `&locationType=${locationType}`;
      }
      
      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      // Transform the backend data to match frontend format
      const transformedInternships = response.data.data.internships.map(transformInternshipData);
      
      return {
        data: {
          internships: transformedInternships,
          total: response.data.data.total,
          page: response.data.data.page,
          totalPages: response.data.data.totalPages,
          limit
        }
      };
    } catch (error: any) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message || 'Failed to search internships'
      );
    }
  }
);

export const approveInternship = createAsyncThunk(
  'admin/approveInternship',
  async (internshipId: string, thunkApi) => {
    try {
      const state = thunkApi.getState() as RootState;
      const token = state.auth.token;
      
      const response = await axios.put(
        `${BACKEND_URL}/api/admin/internships/${internshipId}/approve`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      
      return { 
        internshipId, 
        data: {
          ...response.data.data,
          status: 'approved'
        }
      };
    } catch (error: any) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message || 'Failed to approve internship'
      );
    }
  }
);

export const rejectInternship = createAsyncThunk(
  'admin/rejectInternship',
  async ({ internshipId, reason }: { internshipId: string; reason: string }, thunkApi) => {
    try {
      const state = thunkApi.getState() as RootState;
      const token = state.auth.token;
      
      const response = await axios.put(
        `${BACKEND_URL}/api/admin/internships/${internshipId}/reject`,
        { reason },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );
      
      return { 
        internshipId, 
        data: {
          ...response.data.data,
          status: 'rejected'
        }
      };
    } catch (error: any) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message || 'Failed to reject internship'
      );
    }
  }
);

// Slice
const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    clearAdminState: (state) => {
      Object.assign(state, initialState);
    },
    clearSuccessMessage: (state) => {
      state.successMessage = null;
    },
    clearError: (state) => {
      state.error = null;
    },
    setSelectedStudent: (state, action: PayloadAction<Student | null>) => {
      state.selectedStudent = action.payload;
    },
    setSelectedCompany: (state, action: PayloadAction<Company | null>) => {
      state.selectedCompany = action.payload;
    },
    setSelectedInternship: (state, action: PayloadAction<Internship | null>) => {
      state.selectedInternship = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Dashboard Stats
      .addCase(fetchDashboardStats.pending, (state) => {
        state.statsLoading = true;
        state.statsError = null;
      })
      .addCase(fetchDashboardStats.fulfilled, (state, action) => {
        state.statsLoading = false;
        state.stats = action.payload;
      })
      .addCase(fetchDashboardStats.rejected, (state, action) => {
        state.statsLoading = false;
        state.statsError = action.payload as string;
      })
      
      // Users
      .addCase(fetchUsers.pending, (state) => {
        state.usersLoading = true;
        state.usersError = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.usersLoading = false;
        state.users = action.payload.data?.users || [];
        state.usersPagination = {
          page: action.payload.data?.page || 1,
          limit: action.payload.data?.limit || 10,
          total: action.payload.data?.total || 0,
          totalPages: action.payload.data?.totalPages || 0,
        };
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.usersLoading = false;
        state.usersError = action.payload as string;
      })
      
      .addCase(toggleUserStatus.fulfilled, (state, action) => {
        const index = state.users.findIndex(user => user._id === action.payload.userId);
        if (index !== -1) {
          state.users[index].isActive = !state.users[index].isActive;
        }
        state.successMessage = 'User status updated successfully';
      })
      
      // Students
      .addCase(fetchStudents.pending, (state) => {
        state.studentsLoading = true;
        state.studentsError = null;
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.studentsLoading = false;
        state.students = action.payload.data?.students || [];
        state.studentsPagination = {
          page: action.payload.data?.page || 1,
          limit: action.payload.data?.limit || 10,
          total: action.payload.data?.total || 0,
          totalPages: action.payload.data?.totalPages || 0,
        };
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.studentsLoading = false;
        state.studentsError = action.payload as string;
      })
      
      .addCase(fetchStudentById.fulfilled, (state, action) => {
        state.selectedStudent = action.payload;
      })
      
      .addCase(updateStudent.fulfilled, (state, action) => {
        const index = state.students.findIndex(student => student._id === action.payload._id);
        if (index !== -1) {
          state.students[index] = action.payload;
        }
        if (state.selectedStudent?._id === action.payload._id) {
          state.selectedStudent = action.payload;
        }
        state.successMessage = 'Student updated successfully';
      })
      
      // Companies
      .addCase(fetchCompanies.pending, (state) => {
        state.companiesLoading = true;
        state.companiesError = null;
      })
      .addCase(fetchCompanies.fulfilled, (state, action) => {
        state.companiesLoading = false;
        state.companies = action.payload.data?.companies || [];
        state.companiesPagination = {
          page: action.payload.data?.page || 1,
          limit: action.payload.data?.limit || 10,
          total: action.payload.data?.total || 0,
          totalPages: action.payload.data?.totalPages || 0,
        };
      })
      .addCase(fetchCompanies.rejected, (state, action) => {
        state.companiesLoading = false;
        state.companiesError = action.payload as string;
      })
      
      .addCase(fetchPendingCompanies.pending, (state) => {
        state.pendingCompaniesLoading = true;
      })
      .addCase(fetchPendingCompanies.fulfilled, (state, action) => {
        state.pendingCompaniesLoading = false;
        state.pendingCompanies = action.payload;
      })
      .addCase(fetchPendingCompanies.rejected, (state) => {
        state.pendingCompaniesLoading = false;
        state.pendingCompanies = [];
      })
      
      .addCase(verifyCompany.fulfilled, (state, action) => {
        // Update in companies list
        const companyIndex = state.companies.findIndex(c => c._id === action.payload.companyId);
        if (companyIndex !== -1) {
          state.companies[companyIndex].isVerified = true;
        }
        
        // Update in pending companies list
        state.pendingCompanies = state.pendingCompanies.filter(
          c => c._id !== action.payload.companyId
        );
        
        state.successMessage = 'Company verified successfully';
      })
      
      .addCase(rejectCompany.fulfilled, (state, action) => {
        // Remove from pending companies list
        state.pendingCompanies = state.pendingCompanies.filter(
          c => c._id !== action.payload.companyId
        );
        
        state.successMessage = 'Company rejected successfully';
      })
      
      .addCase(fetchCompanyById.fulfilled, (state, action) => {
        state.selectedCompany = action.payload;
      })
      
      // Internships - Pending
      .addCase(fetchPendingInternships.pending, (state) => {
        state.pendingInternshipsLoading = true;
        state.internshipsError = null;
      })
      .addCase(fetchPendingInternships.fulfilled, (state, action) => {
        state.pendingInternshipsLoading = false;
        state.pendingInternships = action.payload.data?.internships || [];
        state.internshipsPagination = {
          page: action.payload.data?.page || 1,
          limit: action.payload.data?.limit || 10,
          total: action.payload.data?.total || 0,
          totalPages: action.payload.data?.totalPages || 0,
        };
      })
      .addCase(fetchPendingInternships.rejected, (state, action) => {
        state.pendingInternshipsLoading = false;
        state.internshipsError = action.payload as string;
      })
      
      // Internships - All
      .addCase(fetchAllInternships.pending, (state) => {
        state.internshipsLoading = true;
        state.internshipsError = null;
      })
      .addCase(fetchAllInternships.fulfilled, (state, action) => {
        state.internshipsLoading = false;
        state.internships = action.payload.data?.internships || [];
        state.internshipsPagination = {
          page: action.payload.data?.page || 1,
          limit: action.payload.data?.limit || 10,
          total: action.payload.data?.total || 0,
          totalPages: action.payload.data?.totalPages || 0,
        };
      })
      .addCase(fetchAllInternships.rejected, (state, action) => {
        state.internshipsLoading = false;
        state.internshipsError = action.payload as string;
      })
      
      // Internships - Search
      .addCase(searchInternships.pending, (state) => {
        state.internshipsLoading = true;
        state.internshipsError = null;
      })
      .addCase(searchInternships.fulfilled, (state, action) => {
        state.internshipsLoading = false;
        state.internships = action.payload.data?.internships || [];
        state.internshipsPagination = {
          page: action.payload.data?.page || 1,
          limit: action.payload.data?.limit || 10,
          total: action.payload.data?.total || 0,
          totalPages: action.payload.data?.totalPages || 0,
        };
      })
      .addCase(searchInternships.rejected, (state, action) => {
        state.internshipsLoading = false;
        state.internshipsError = action.payload as string;
      })
      
      .addCase(approveInternship.fulfilled, (state, action) => {
        // Update in pending internships list
        state.pendingInternships = state.pendingInternships.filter(
          i => i._id !== action.payload.internshipId
        );
        
        // Update in all internships list
        const index = state.internships.findIndex(i => i._id === action.payload.internshipId);
        if (index !== -1) {
          state.internships[index].status = 'approved';
          state.internships[index].approval_status = 'Approved';
        }
        
        state.successMessage = 'Internship approved successfully';
      })
      
      .addCase(rejectInternship.fulfilled, (state, action) => {
        // Remove from pending internships list
        state.pendingInternships = state.pendingInternships.filter(
          i => i._id !== action.payload.internshipId
        );
        
        // Update in all internships list
        const index = state.internships.findIndex(i => i._id === action.payload.internshipId);
        if (index !== -1) {
          state.internships[index].status = 'rejected';
          state.internships[index].approval_status = 'Rejected';
        }
        
        state.successMessage = 'Internship rejected successfully';
      });
  },
});

export const {
  clearAdminState,
  clearSuccessMessage,
  clearError,
  setSelectedStudent,
  setSelectedCompany,
  setSelectedInternship,
} = adminSlice.actions;

export default adminSlice.reducer;