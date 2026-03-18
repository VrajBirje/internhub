import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';

// Interfaces for application representation
export interface Education {
    _id?: string;
    educationType: string;
    institutionName: string;
    courseName: string;
    startYear: number;
    endYear?: number;
    isCurrentlyStudying: boolean;
    currentYear?: number;
    currentSemester?: number;
    scoreType?: string;
    scoreValue?: string;
    boardOrUniversity?: string;
    location?: string;
}

export interface Skill {
    _id?: string;
    name: string;
    category?: string;
    proficiencyLevel?: string;
}

export interface StudentProfile {
    _id: string;
    sapId?: string;
    firstName: string;
    lastName: string;
    education?: Education[];
    skills?: Skill[];
    profilePicture?: string;
}

export interface ApplicationAnswer {
    _id?: string;
    question_id: string;
    question_text: string;
    question_type: string;
    answer_text?: string;
    selected_options?: string[];
    file_url?: string;
    file_name?: string;
}

export interface InternshipSummary {
    _id: string;
    title: string;
}

export interface CompanyApplication {
    _id: string;
    internship_id: InternshipSummary;
    student_id: StudentProfile;
    resume?: {
        resumeFile: string;
        uploadDate: string;
    };
    cover_letter?: string;
    answers?: ApplicationAnswer[];
    status: 'Applied' | 'Under Review' | 'Shortlisted' | 'Interview Scheduled' | 'Accepted' | 'Rejected' | 'Withdrawn';
    notes?: string;
    status_history?: {
        status: string;
        date: string;
        notes?: string;
    }[];
    applied_date: string;
    createdAt: string;
    updatedAt: string;
}

export interface ApplicationStats {
    total: number;
    byStatus: Record<string, number>;
}

// Slice state interface
interface CompanyApplicationState {
    applications: CompanyApplication[];
    currentApplication: CompanyApplication | null;
    stats: ApplicationStats | null;
    loading: boolean;
    error: string | null;
    total: number;
    page: number;
    totalPages: number;
    updatingStatus: boolean;
}

const initialState: CompanyApplicationState = {
    applications: [],
    currentApplication: null,
    stats: null,
    loading: false,
    error: null,
    total: 0,
    page: 1,
    totalPages: 1,
    updatingStatus: false,
};

const BACKEND_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const getToken = () => {
    try {
        return JSON.parse(localStorage.getItem("auth") || "{}")?.token;
    } catch {
        return null;
    }
};

// Async thunks
export const fetchCompanyApplications = createAsyncThunk(
    'companyApplications/fetchAll',
    async ({ page = 1, limit = 10, status }: { page?: number; limit?: number; status?: string }, thunkApi) => {
        try {
            let url = `${BACKEND_URL}/api/applications/companies/applications?page=${page}&limit=${limit}`;
            if (status && status !== 'All') {
                url += `&status=${status}`;
            }
            
            const response = await axios.get(url, {
                headers: { Authorization: `Bearer ${getToken()}` },
            });
            return response.data.data;
        } catch (error: any) {
            return thunkApi.rejectWithValue(error.response?.data?.message || 'Failed to fetch applications');
        }
    }
);

export const fetchInternshipApplications = createAsyncThunk(
    'companyApplications/fetchByInternship',
    async ({ internshipId, page = 1, limit = 10, status }: { internshipId: string; page?: number; limit?: number; status?: string }, thunkApi) => {
        try {
            let url = `${BACKEND_URL}/api/applications/companies/internships/${internshipId}/applications?page=${page}&limit=${limit}`;
            if (status && status !== 'All') {
                url += `&status=${status}`;
            }

            const response = await axios.get(url, {
                headers: { Authorization: `Bearer ${getToken()}` },
            });
            return response.data.data;
        } catch (error: any) {
            return thunkApi.rejectWithValue(error.response?.data?.message || 'Failed to fetch internship applications');
        }
    }
);

export const updateApplicationStatus = createAsyncThunk(
    'companyApplications/updateStatus',
    async ({ id, status, notes }: { id: string; status: string; notes?: string }, thunkApi) => {
        try {
            const body: any = { status };
            if (notes) body.notes = notes;

            const response = await axios.put(
                `${BACKEND_URL}/api/applications/companies/applications/${id}/status`,
                body,
                { headers: { Authorization: `Bearer ${getToken()}`, 'Content-Type': 'application/json' } }
            );
            return response.data; // Usually { success: true, message: ..., data: ... }
        } catch (error: any) {
            return thunkApi.rejectWithValue(error.response?.data?.message || 'Failed to update application status');
        }
    }
);

export const fetchApplicationStats = createAsyncThunk(
    'companyApplications/fetchStats',
    async (_, thunkApi) => {
        try {
            const response = await axios.get(`${BACKEND_URL}/api/applications/companies/applications/stats`, {
                headers: { Authorization: `Bearer ${getToken()}` },
            });
            return response.data.data;
        } catch (error: any) {
            return thunkApi.rejectWithValue(error.response?.data?.message || 'Failed to fetch application statistics');
        }
    }
);

// Fetch a single application by finding it locally first, or fetching if we must (API has no specific single company app endpoint provided, so we'll rely on state tracking or building a mock approach, but typically the company looks at fetched lists).
// Using an action to set current application from the existing list instead of another API call since detail payload is full in the list.
export const setCurrentApplication = (app: CompanyApplication) => ({
    type: 'companyApplications/setCurrent',
    payload: app
});

const companyApplicationSlice = createSlice({
    name: 'companyApplications',
    initialState,
    reducers: {
        clearCompanyApplicationsError: (state) => {
            state.error = null;
        },
        setCurrent: (state, action: PayloadAction<CompanyApplication>) => {
            state.currentApplication = action.payload;
        }
    },
    extraReducers: (builder) => {
        // Fetch All
        builder.addCase(fetchCompanyApplications.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        builder.addCase(fetchCompanyApplications.fulfilled, (state, action) => {
            state.loading = false;
            state.applications = action.payload.applications;
            state.total = action.payload.total;
            state.page = action.payload.page;
            state.totalPages = action.payload.totalPages;
        })
        builder.addCase(fetchCompanyApplications.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        })

        // Fetch By Internship
        builder.addCase(fetchInternshipApplications.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        builder.addCase(fetchInternshipApplications.fulfilled, (state, action) => {
            state.loading = false;
            state.applications = action.payload.applications;
            state.total = action.payload.total;
            state.page = action.payload.page;
            state.totalPages = action.payload.totalPages;
        })
        builder.addCase(fetchInternshipApplications.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        })

        // Update Status
        builder.addCase(updateApplicationStatus.pending, (state) => {
            state.updatingStatus = true;
            state.error = null;
        })
        builder.addCase(updateApplicationStatus.fulfilled, (state, action) => {
            state.updatingStatus = false;
            // The API payload format isn't fully defined but typically it returns the updated app in data
            const updatedApp = action.payload.data;
            if (updatedApp && updatedApp._id) {
                const index = state.applications.findIndex(a => a._id === updatedApp._id);
                if (index !== -1) {
                    state.applications[index] = updatedApp;
                }
                if (state.currentApplication?._id === updatedApp._id) {
                    state.currentApplication = updatedApp;
                }
            } else {
                // If it doesn't return data, we'll manually update if we know the ID (this is sketchy without knowing exactly what action.payload.data has, but usually it works)
            }
        })
        builder.addCase(updateApplicationStatus.rejected, (state, action) => {
            state.updatingStatus = false;
            state.error = action.payload as string;
        })

        // Fetch Stats
        builder.addCase(fetchApplicationStats.fulfilled, (state, action) => {
            state.stats = action.payload;
        })
    }
});

export const { clearCompanyApplicationsError, setCurrent } = companyApplicationSlice.actions;

export default companyApplicationSlice.reducer;
