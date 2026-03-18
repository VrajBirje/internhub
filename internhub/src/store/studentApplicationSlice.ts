import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';

export interface ApplicationAnswer {
    question_id: string;
    question_text: string;
    question_type: string;
    answer_text?: string;
    selected_options?: string[];
    file_url?: string;
    file_name?: string;
    _id?: string;
}

export interface Application {
    _id: string;
    internship_id: {
        _id: string;
        company_id: {
            _id: string;
            companyName: string;
            logoUrl: string;
        };
        title: string;
        description: string;
        application_deadline: string;
    };
    student_id: string;
    resume: {
        resumeFile: string;
        uploadDate?: string;
        _id?: string;
    };
    cover_letter: string;
    answers: ApplicationAnswer[];
    status: string;
    status_history: any[];
    applied_date: string;
    createdAt: string;
    updatedAt: string;
    __v?: number;
}

export interface ApplyToInternshipPayload {
    internshipId: string;
    data: {
        cover_letter: string;
        answers: ApplicationAnswer[];
        resume: {
            resumeFile: string;
        };
    };
}

interface StudentApplicationState {
    applications: Application[];
    currentApplication: Application | null;
    loading: boolean;
    error: string | null;
    applying: boolean;
    withdrawing: boolean;
    total: number;
    page: number;
    totalPages: number;
}

const initialState: StudentApplicationState = {
    applications: [],
    currentApplication: null,
    loading: false,
    error: null,
    applying: false,
    withdrawing: false,
    total: 0,
    page: 1,
    totalPages: 1,
};

const BACKEND_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const getToken = () => {
    try {
        return JSON.parse(localStorage.getItem("auth") || "{}")?.token;
    } catch {
        return null;
    }
};

const getHeaders = () => {
    const token = getToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
};

// Apply to internship
export const applyToInternship = createAsyncThunk(
    'studentApplications/applyToInternship',
    async ({ internshipId, data }: ApplyToInternshipPayload, thunkApi) => {
        try {
            const response = await axios.post(
                `${BACKEND_URL}/api/applications/students/internships/${internshipId}/apply`,
                data,
                { headers: getHeaders() }
            );
            return response.data;
        } catch (error: any) {
            return thunkApi.rejectWithValue(
                error.response?.data?.message || 'Failed to apply to internship'
            );
        }
    }
);

// Fetch applications with pagination
export const fetchStudentApplications = createAsyncThunk(
    'studentApplications/fetchStudentApplications',
    async ({ page = 1, limit = 10 }: { page?: number; limit?: number } = {}, thunkApi) => {
        try {
            const response = await axios.get(
                `${BACKEND_URL}/api/applications/students/applications?page=${page}&limit=${limit}`,
                { headers: getHeaders() }
            );
            return response.data.data;
        } catch (error: any) {
            return thunkApi.rejectWithValue(
                error.response?.data?.message || 'Failed to fetch applications'
            );
        }
    }
);

// Get application by ID
export const fetchStudentApplicationById = createAsyncThunk(
    'studentApplications/fetchStudentApplicationById',
    async (id: string, thunkApi) => {
        try {
            const response = await axios.get(
                `${BACKEND_URL}/api/applications/students/applications/${id}`,
                { headers: getHeaders() }
            );
            return response.data.data;
        } catch (error: any) {
            return thunkApi.rejectWithValue(
                error.response?.data?.message || 'Failed to fetch application details'
            );
        }
    }
);

// Withdraw application
export const withdrawApplication = createAsyncThunk(
    'studentApplications/withdrawApplication',
    async (id: string, thunkApi) => {
        try {
            await axios.put(
                `${BACKEND_URL}/api/applications/students/applications/${id}/withdraw`,
                {},
                { headers: getHeaders() }
            );
            return id;
        } catch (error: any) {
            return thunkApi.rejectWithValue(
                error.response?.data?.message || 'Failed to withdraw application'
            );
        }
    }
);

const studentApplicationSlice = createSlice({
    name: 'studentApplications',
    initialState,
    reducers: {
        clearCurrentApplication: (state) => {
            state.currentApplication = null;
        },
        clearError: (state) => {
            state.error = null;
        },
        setPage: (state, action: PayloadAction<number>) => {
            state.page = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            // Apply
            .addCase(applyToInternship.pending, (state) => {
                state.applying = true;
                state.error = null;
            })
            .addCase(applyToInternship.fulfilled, (state) => {
                state.applying = false;
            })
            .addCase(applyToInternship.rejected, (state, action) => {
                state.applying = false;
                state.error = action.payload as string;
            })

            // Fetch applications
            .addCase(fetchStudentApplications.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchStudentApplications.fulfilled, (state, action) => {
                state.loading = false;
                state.applications = action.payload.applications;
                state.total = action.payload.total;
                state.page = action.payload.page;
                state.totalPages = action.payload.totalPages;
            })
            .addCase(fetchStudentApplications.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })

            // Fetch by ID
            .addCase(fetchStudentApplicationById.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchStudentApplicationById.fulfilled, (state, action) => {
                state.loading = false;
                state.currentApplication = action.payload;
            })
            .addCase(fetchStudentApplicationById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })

            // Withdraw
            .addCase(withdrawApplication.pending, (state) => {
                state.withdrawing = true;
                state.error = null;
            })
            .addCase(withdrawApplication.fulfilled, (state, action) => {
                state.withdrawing = false;
                // Update applications list
                const appIndex = state.applications.findIndex(a => a._id === action.payload);
                if (appIndex !== -1) {
                    state.applications[appIndex].status = 'Withdrawn';
                }
                if (state.currentApplication && state.currentApplication._id === action.payload) {
                    state.currentApplication.status = 'Withdrawn';
                }
            })
            .addCase(withdrawApplication.rejected, (state, action) => {
                state.withdrawing = false;
                state.error = action.payload as string;
            });
    },
});

export const { clearCurrentApplication, clearError, setPage } = studentApplicationSlice.actions;
export default studentApplicationSlice.reducer;
