// store/companySlice.ts
import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';

export interface CompanyAddress {
    _id?: string;
    addressType: 'Headquarters' | 'Office' | 'Other';
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    country: string;
    pincode: string;
    isPrimary: boolean;
}

export interface CompanyContact {
    _id?: string;
    contactName: string;
    designation?: string;
    email: string;
    phoneNumber: string;
    isPrimary: boolean;
}

export interface CompanyProfile {
    _id: string;
    companyName: string;
    description: string;
    industry: string;
    websiteUrl: string;
    foundedYear: number;
    companySize: string;
    logoUrl: string;
    addresses: CompanyAddress[];
    contacts: CompanyContact[];
    isVerified: boolean;
    registrationStep: number;
    profileCompletion: number;
    createdAt: string;
    updatedAt: string;
}

interface CompanyState {
    profile: CompanyProfile | null;
    loading: boolean;
    error: string | null;
    updating: boolean;
}

const initialState: CompanyState = {
    profile: null,
    loading: false,
    error: null,
    updating: false,
};

const BACKEND_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
const auth = JSON.parse(localStorage.getItem('auth') || '{}');
const getAuthToken = () => {
    const auth = localStorage.getItem('auth');
    return auth ? JSON.parse(auth).token : null;
};

export const fetchCompanyProfile = createAsyncThunk(
    'company/fetchProfile',
    async (_, thunkApi) => {
        try {
            const response = await axios.get(
                `${BACKEND_URL}/api/companies/profile`,
                {
                    headers: {
                        Authorization: `Bearer ${auth.token}`,
                    },
                }
            );

            return response.data.data;
        } catch (error: any) {
            return thunkApi.rejectWithValue(
                error.response?.data?.message || 'Failed to fetch company profile'
            );
        }
    }
);

// Update company details
export const updateCompanyDetails = createAsyncThunk(
    'company/updateDetails',
    async (data: Partial<CompanyProfile>, thunkApi) => {
        try {
            const response = await axios.put(
                `${BACKEND_URL}/api/companies/profile`,
                data,
                {
                    headers: {
                        Authorization: `Bearer ${getAuthToken()}`,
                        'Content-Type': 'application/json',
                    }
                }
            );
            return response.data.data;
        } catch (error: any) {
            return thunkApi.rejectWithValue(
                error.response?.data?.message || 'Failed to update company details'
            );
        }
    }
);

// Add address
export const addAddress = createAsyncThunk(
    'company/addAddress',
    async (address: Omit<CompanyAddress, '_id'>, thunkApi) => {
        try {
            const response = await axios.post(
                `${BACKEND_URL}/api/companies/addresses`,
                address,
                {
                    headers: {
                        Authorization: `Bearer ${getAuthToken()}`,
                        'Content-Type': 'application/json',
                    }
                }
            );
            return response.data.data;
        } catch (error: any) {
            return thunkApi.rejectWithValue(
                error.response?.data?.message || 'Failed to add address'
            );
        }
    }
);

// Update address
export const updateAddress = createAsyncThunk(
    'company/updateAddress',
    async ({ id, data }: { id: string; data: Partial<CompanyAddress> }, thunkApi) => {
        try {
            const response = await axios.put(
                `${BACKEND_URL}/api/companies/addresses/${id}`,
                data,
                {
                    headers: {
                        Authorization: `Bearer ${getAuthToken()}`,
                        'Content-Type': 'application/json',
                    }
                }
            );
            return response.data.data;
        } catch (error: any) {
            return thunkApi.rejectWithValue(
                error.response?.data?.message || 'Failed to update address'
            );
        }
    }
);

// Delete address
export const deleteAddress = createAsyncThunk(
    'company/deleteAddress',
    async (id: string, thunkApi) => {
        try {
            await axios.delete(
                `${BACKEND_URL}/api/companies/addresses/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${getAuthToken()}`,
                    }
                }
            );
            return id;
        } catch (error: any) {
            return thunkApi.rejectWithValue(
                error.response?.data?.message || 'Failed to delete address'
            );
        }
    }
);

// Add contact
export const addContact = createAsyncThunk(
    'company/addContact',
    async (contact: Omit<CompanyContact, '_id'>, thunkApi) => {
        try {
            const response = await axios.post(
                `${BACKEND_URL}/api/companies/contacts`,
                contact,
                {
                    headers: {
                        Authorization: `Bearer ${getAuthToken()}`,
                        'Content-Type': 'application/json',
                    }
                }
            );
            return response.data.data;
        } catch (error: any) {
            return thunkApi.rejectWithValue(
                error.response?.data?.message || 'Failed to add contact'
            );
        }
    }
);

// Update contact
export const updateContact = createAsyncThunk(
    'company/updateContact',
    async ({ id, data }: { id: string; data: Partial<CompanyContact> }, thunkApi) => {
        try {
            const response = await axios.put(
                `${BACKEND_URL}/api/companies/contacts/${id}`,
                data,
                {
                    headers: {
                        Authorization: `Bearer ${getAuthToken()}`,
                        'Content-Type': 'application/json',
                    }
                }
            );
            return response.data.data;
        } catch (error: any) {
            return thunkApi.rejectWithValue(
                error.response?.data?.message || 'Failed to update contact'
            );
        }
    }
);

// Delete contact
export const deleteContact = createAsyncThunk(
    'company/deleteContact',
    async (id: string, thunkApi) => {
        try {
            await axios.delete(
                `${BACKEND_URL}/api/companies/contacts/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${getAuthToken()}`,
                    }
                }
            );
            return id;
        } catch (error: any) {
            return thunkApi.rejectWithValue(
                error.response?.data?.message || 'Failed to delete contact'
            );
        }
    }
);

const companySlice = createSlice({
    name: 'company',
    initialState,
    reducers: {
        clearCompanyProfile: (state) => {
            state.profile = null;
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // Fetch profile
            .addCase(fetchCompanyProfile.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchCompanyProfile.fulfilled, (state, action) => {
                state.loading = false;
                state.profile = action.payload;
            })
            .addCase(fetchCompanyProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })

            // Update details
            .addCase(updateCompanyDetails.pending, (state) => {
                state.updating = true;
                state.error = null;
            })
            .addCase(updateCompanyDetails.fulfilled, (state, action) => {
                state.updating = false;
                state.profile = action.payload;
            })
            .addCase(updateCompanyDetails.rejected, (state, action) => {
                state.updating = false;
                state.error = action.payload as string;
            })

            // Add address
            .addCase(addAddress.fulfilled, (state, action) => {
                if (state.profile) {
                    state.profile.addresses.push(action.payload);
                }
            })

            // Update address
            .addCase(updateAddress.fulfilled, (state, action) => {
                if (state.profile) {
                    const index = state.profile.addresses.findIndex(addr => addr._id === action.payload._id);
                    if (index !== -1) {
                        state.profile.addresses[index] = action.payload;
                    }
                }
            })

            // Delete address
            .addCase(deleteAddress.fulfilled, (state, action) => {
                if (state.profile) {
                    state.profile.addresses = state.profile.addresses.filter(
                        addr => addr._id !== action.payload
                    );
                }
            })

            // Add contact
            .addCase(addContact.fulfilled, (state, action) => {
                if (state.profile) {
                    state.profile.contacts.push(action.payload);
                }
            })

            // Update contact
            .addCase(updateContact.fulfilled, (state, action) => {
                if (state.profile) {
                    const index = state.profile.contacts.findIndex(contact => contact._id === action.payload._id);
                    if (index !== -1) {
                        state.profile.contacts[index] = action.payload;
                    }
                }
            })

            // Delete contact
            .addCase(deleteContact.fulfilled, (state, action) => {
                if (state.profile) {
                    state.profile.contacts = state.profile.contacts.filter(
                        contact => contact._id !== action.payload
                    );
                }
            });
    },
});

export const { clearCompanyProfile } = companySlice.actions;
export default companySlice.reducer;