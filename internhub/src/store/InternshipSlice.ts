// store/internshipSlice.ts
import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';

// Types
export interface Duration {
    duration_value: number;
    duration_unit: 'Days' | 'Weeks' | 'Months';
    start_date_type: 'Immediately' | 'Fixed Date' | 'Flexible';
    fixed_start_date?: Date;
}

export interface Location {
    location_type: 'Remote' | 'On-site' | 'Hybrid';
    address?: {
        street?: string;
        city?: string;
        state?: string;
        country?: string;
        zip_code?: string;
        coordinates?: {
            latitude?: number;
            longitude?: number;
        };
    };
}

export interface Stipend {
    is_paid: boolean;
    min_amount?: number;
    max_amount?: number;
    currency?: string;
    stipend_period?: 'Per Month' | 'Per Week' | 'One-time' | 'Performance Based';
}

export interface Question {
    _id?: string;
    question_text: string;
    question_type: 'text' | 'textarea' | 'multiple_choice' | 'file';
    is_required: boolean;
    options?: string[];
    max_length?: number;
    file_types?: string[];
}

export interface Internship {
    _id: string;
    company_id: {
        _id: string;
        companyName: string;
        logoUrl: string;
    };
    title: string;
    description: string;
    category_id: {
        _id: string;
        category_name: string;
    };
    skills_required: string[];
    responsibilities: string[];
    perks: string[];
    who_can_apply?: string;
    number_of_openings: number;
    questions: Question[];
    duration: Duration;
    location: Location;
    stipend: Stipend;
    is_active: boolean;
    application_deadline: string;
    created_by: string;
    approval_status: 'Pending' | 'Approved' | 'Rejected';
    views_count: number;
    applications_count: number;
    createdAt: string;
    updatedAt: string;
    __v?: number;
}

export interface CreateInternshipData {
    title: string;
    description: string;
    category_id: string;
    skills_required: string[];
    responsibilities: string[];
    perks?: string[];
    who_can_apply?: string;
    number_of_openings: number;
    questions?: Question[];
    duration: Duration;
    location: Location;
    stipend: Stipend;
    application_deadline: string;
}

export interface UpdateInternshipData {
    title?: string;
    description?: string;
    category_id?: string;
    skills_required?: string[];
    responsibilities?: string[];
    perks?: string[];
    who_can_apply?: string;
    number_of_openings?: number;
    questions?: Question[];
    duration?: Duration;
    location?: Location;
    stipend?: Stipend;
    application_deadline?: string;
}

interface InternshipState {
    internships: Internship[];
    currentInternship: Internship | null;
    loading: boolean;
    error: string | null;
    creating: boolean;
    updating: boolean;
    deleting: boolean;
    total: number;
    page: number;
    totalPages: number;
}

const initialState: InternshipState = {
    internships: [],
    currentInternship: null,
    loading: false,
    error: null,
    creating: false,
    updating: false,
    deleting: false,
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

// Get company internships
export const fetchCompanyInternships = createAsyncThunk(
    'internships/fetchCompanyInternships',
    async ({ page = 1, limit = 10 }: { page?: number; limit?: number }, thunkApi) => {
        try {
            const response = await axios.get(
                `${BACKEND_URL}/api/internships/company/my-internships?page=${page}&limit=${limit}`,
                {
                    headers: {
                        Authorization: `Bearer ${getToken()}`,
                    },
                }
            );
            return response.data.data;
        } catch (error: any) {
            return thunkApi.rejectWithValue(
                error.response?.data?.message || 'Failed to fetch internships'
            );
        }
    }
);

// Get internship by ID
export const fetchInternshipById = createAsyncThunk(
    'internships/fetchInternshipById',
    async (id: string, thunkApi) => {
        try {
            const response = await axios.get(`${BACKEND_URL}/api/internships/${id}`, {
                headers: {
                    Authorization: `Bearer ${getToken()}`,
                },
            });
            return response.data.data;
        } catch (error: any) {
            return thunkApi.rejectWithValue(
                error.response?.data?.message || 'Failed to fetch internship'
            );
        }
    }
);

// Create internship
export const createInternship = createAsyncThunk(
    'internships/createInternship',
    async (data: CreateInternshipData, thunkApi) => {
        try {
            const response = await axios.post(
                `${BACKEND_URL}/api/internships`,
                data,
                {
                    headers: {
                        Authorization: `Bearer ${getToken()}`,
                        'Content-Type': 'application/json',
                    },
                }
            );
            return response.data.data;
        } catch (error: any) {
            return thunkApi.rejectWithValue(
                error.response?.data?.message || 'Failed to create internship'
            );
        }
    }
);

// Update internship
export const updateInternship = createAsyncThunk(
    'internships/updateInternship',
    async ({ id, data }: { id: string; data: UpdateInternshipData }, thunkApi) => {
        try {
            const response = await axios.put(
                `${BACKEND_URL}/api/internships/${id}`,
                data,
                {
                    headers: {
                        Authorization: `Bearer ${getToken()}`,
                        'Content-Type': 'application/json',
                    },
                }
            );
            return response.data.data;
        } catch (error: any) {
            return thunkApi.rejectWithValue(
                error.response?.data?.message || 'Failed to update internship'
            );
        }
    }
);

// Toggle internship status
export const toggleInternshipStatus = createAsyncThunk(
    'internships/toggleStatus',
    async ({ id, isActive }: { id: string; isActive: boolean }, thunkApi) => {
        try {
            const response = await axios.put(
                `${BACKEND_URL}/api/internships/${id}/status`,
                { isActive },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`,
                        'Content-Type': 'application/json',
                    },
                }
            );
            return response.data.data;
        } catch (error: any) {
            return thunkApi.rejectWithValue(
                error.response?.data?.message || 'Failed to update internship status'
            );
        }
    }
);

// Delete internship
export const deleteInternship = createAsyncThunk(
    'internships/deleteInternship',
    async (id: string, thunkApi) => {
        try {
            await axios.delete(`${BACKEND_URL}/api/internships/${id}`, {
                headers: {
                    Authorization: `Bearer ${getToken()}`,
                },
            });
            return id;
        } catch (error: any) {
            return thunkApi.rejectWithValue(
                error.response?.data?.message || 'Failed to delete internship'
            );
        }
    }
);

const internshipSlice = createSlice({
    name: 'internships',
    initialState,
    reducers: {
        clearCurrentInternship: (state) => {
            state.currentInternship = null;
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
            // Fetch company internships
            .addCase(fetchCompanyInternships.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchCompanyInternships.fulfilled, (state, action) => {
                state.loading = false;
                state.internships = action.payload.internships;
                state.total = action.payload.total;
                state.page = action.payload.page;
                state.totalPages = action.payload.totalPages;
            })
            .addCase(fetchCompanyInternships.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })

            // Fetch internship by ID
            .addCase(fetchInternshipById.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchInternshipById.fulfilled, (state, action) => {
                state.loading = false;
                state.currentInternship = action.payload;
            })
            .addCase(fetchInternshipById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })

            // Create internship
            .addCase(createInternship.pending, (state) => {
                state.creating = true;
                state.error = null;
            })
            .addCase(createInternship.fulfilled, (state, action) => {
                state.creating = false;
                state.internships.unshift(action.payload);
                state.total += 1;
            })
            .addCase(createInternship.rejected, (state, action) => {
                state.creating = false;
                state.error = action.payload as string;
            })

            // Update internship
            .addCase(updateInternship.pending, (state) => {
                state.updating = true;
                state.error = null;
            })
            .addCase(updateInternship.fulfilled, (state, action) => {
                state.updating = false;
                const index = state.internships.findIndex(internship => internship._id === action.payload._id);
                if (index !== -1) {
                    state.internships[index] = action.payload;
                }
                if (state.currentInternship?._id === action.payload._id) {
                    state.currentInternship = action.payload;
                }
            })
            .addCase(updateInternship.rejected, (state, action) => {
                state.updating = false;
                state.error = action.payload as string;
            })

            // Toggle status
            .addCase(toggleInternshipStatus.fulfilled, (state, action) => {
                const index = state.internships.findIndex(internship => internship._id === action.payload._id);
                if (index !== -1) {
                    state.internships[index] = action.payload;
                }
                if (state.currentInternship?._id === action.payload._id) {
                    state.currentInternship = action.payload;
                }
            })

            // Delete internship
            .addCase(deleteInternship.pending, (state) => {
                state.deleting = true;
                state.error = null;
            })
            .addCase(deleteInternship.fulfilled, (state, action) => {
                state.deleting = false;
                state.internships = state.internships.filter(internship => internship._id !== action.payload);
                state.total -= 1;
            })
            .addCase(deleteInternship.rejected, (state, action) => {
                state.deleting = false;
                state.error = action.payload as string;
            });
    },
});

export const { clearCurrentInternship, clearError, setPage } = internshipSlice.actions;
export default internshipSlice.reducer;