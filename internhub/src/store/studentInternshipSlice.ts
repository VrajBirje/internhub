import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import type { Internship } from './InternshipSlice';

export interface FetchInternshipsParams {
    page?: number;
    limit?: number;
    locationType?: string;
    isPaid?: boolean;
    category?: string;
    skills?: string[];
}

export interface SearchInternshipsParams extends FetchInternshipsParams {
    q: string;
}

interface StudentInternshipState {
    internships: Internship[];
    currentInternship: Internship | null;
    loading: boolean;
    error: string | null;
    total: number;
    page: number;
    totalPages: number;
}

const initialState: StudentInternshipState = {
    internships: [],
    currentInternship: null,
    loading: false,
    error: null,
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

// Fetch all internships (with filters)
export const fetchStudentInternships = createAsyncThunk(
    'studentInternships/fetchStudentInternships',
    async (params: FetchInternshipsParams = {}, thunkApi) => {
        try {
            const { page = 1, limit = 10, locationType, isPaid, category, skills } = params;
            
            let query = `?page=${page}&limit=${limit}`;
            if (locationType) query += `&locationType=${locationType}`;
            if (isPaid !== undefined) query += `&isPaid=${isPaid}`;
            if (category) query += `&category=${category}`;
            if (skills && skills.length > 0) {
                skills.forEach(skill => {
                    query += `&skills=${encodeURIComponent(skill)}`;
                });
            }

            const response = await axios.get(`${BACKEND_URL}/api/internships${query}`, {
                headers: getHeaders(),
            });
            return response.data.data;
        } catch (error: any) {
            return thunkApi.rejectWithValue(
                error.response?.data?.message || 'Failed to fetch internships'
            );
        }
    }
);

// Search internships
export const searchStudentInternships = createAsyncThunk(
    'studentInternships/searchStudentInternships',
    async (params: SearchInternshipsParams, thunkApi) => {
        try {
            const { q, page = 1, limit = 10, locationType, isPaid, category, skills } = params;
            
            let query = `?q=${encodeURIComponent(q)}&page=${page}&limit=${limit}`;
            if (locationType) query += `&locationType=${locationType}`;
            if (isPaid !== undefined) query += `&isPaid=${isPaid}`;
            if (category) query += `&category=${category}`;
            if (skills && skills.length > 0) {
                skills.forEach(skill => {
                    query += `&skills=${encodeURIComponent(skill)}`;
                });
            }

            const response = await axios.get(`${BACKEND_URL}/api/internships/search${query}`, {
                headers: getHeaders(),
            });
            return response.data.data;
        } catch (error: any) {
            return thunkApi.rejectWithValue(
                error.response?.data?.message || 'Failed to search internships'
            );
        }
    }
);

// Get internship by ID
export const fetchStudentInternshipById = createAsyncThunk(
    'studentInternships/fetchStudentInternshipById',
    async (id: string, thunkApi) => {
        try {
            const response = await axios.get(`${BACKEND_URL}/api/internships/${id}`, {
                headers: getHeaders(),
            });
            return response.data.data;
        } catch (error: any) {
            return thunkApi.rejectWithValue(
                error.response?.data?.message || 'Failed to fetch internship details'
            );
        }
    }
);

const studentInternshipSlice = createSlice({
    name: 'studentInternships',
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
            // Fetch internships
            .addCase(fetchStudentInternships.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchStudentInternships.fulfilled, (state, action) => {
                state.loading = false;
                state.internships = action.payload.internships;
                state.total = action.payload.total;
                state.page = action.payload.page;
                state.totalPages = action.payload.totalPages;
            })
            .addCase(fetchStudentInternships.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })

            // Search internships
            .addCase(searchStudentInternships.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(searchStudentInternships.fulfilled, (state, action) => {
                state.loading = false;
                state.internships = action.payload.internships;
                state.total = action.payload.total;
                state.page = action.payload.page;
                state.totalPages = action.payload.totalPages;
            })
            .addCase(searchStudentInternships.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })

            // Fetch internship by ID
            .addCase(fetchStudentInternshipById.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchStudentInternshipById.fulfilled, (state, action) => {
                state.loading = false;
                state.currentInternship = action.payload;
            })
            .addCase(fetchStudentInternshipById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    },
});

export const { clearCurrentInternship, clearError, setPage } = studentInternshipSlice.actions;
export default studentInternshipSlice.reducer;
