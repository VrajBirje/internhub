import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';

export interface CompanyAddress {
  addressType: 'Headquarters' | 'Office' | 'Other';
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  isPrimary: boolean;
}

export interface CompanyContact {
  contactName: string;
  designation: string;
  email: string;
  phoneNumber: string;
  isPrimary: boolean;
}

export interface PersonalInfo {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  companyName: string;
}

export interface CompanyDetails {
  description: string;
  industry: string;
  websiteUrl: string;
  foundedYear: number | string;
  companySize: '1-10' | '11-50' | '51-200' | '201-500' | '501-1000' | '1001-5000' | '5001-10000' | '10000+';
  logoUrl: string;
}

export interface CompanyRegistrationState {
  step: number;
  personalInfo: PersonalInfo;
  companyDetails: CompanyDetails;
  addresses: CompanyAddress[];
  contacts: CompanyContact[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  isRegistered: boolean;
  registeredEmail: string | null;
  showEmailModal: boolean;
  isEmailVerified: boolean;
}

const initialState: CompanyRegistrationState = {
  step: 1,
  personalInfo: {
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    companyName: ''
  },
  companyDetails: {
    description: '',
    industry: '',
    websiteUrl: '',
    foundedYear: '',
    companySize: '1-10',
    logoUrl: ''
  },
  addresses: [],
  contacts: [],
  status: 'idle',
  error: null,
  isRegistered: false,
  registeredEmail: null,
  showEmailModal: false,
  isEmailVerified: false
};

const BACKEND_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

// Complete company registration
export const completeCompanyRegistration = createAsyncThunk<
  any,
  void,
  { state: { companyRegistration: CompanyRegistrationState } }
>('company/completeRegistration', async (_arg, thunkApi) => {
  const state = thunkApi.getState().companyRegistration;

  // Validate password confirmation
  if (state.personalInfo.password !== state.personalInfo.confirmPassword) {
    return thunkApi.rejectWithValue('Passwords do not match');
  }

  const payload = {
    // Step 1: Basic Info
    username: state.personalInfo.username,
    email: state.personalInfo.email,
    password: state.personalInfo.password,
    companyName: state.personalInfo.companyName,
    
    // Step 2: Company Details
    description: state.companyDetails.description,
    industry: state.companyDetails.industry,
    websiteUrl: state.companyDetails.websiteUrl,
    foundedYear: state.companyDetails.foundedYear ? parseInt(state.companyDetails.foundedYear.toString()) : undefined,
    companySize: state.companyDetails.companySize,
    logoUrl: state.companyDetails.logoUrl || undefined,
    
    // Step 3: Addresses & Contacts
    addresses: state.addresses,
    contacts: state.contacts
  };

  try {
    const response = await axios.post(
      `${BACKEND_URL}/api/companies/register/complete`,
      payload,
      {
        headers: { 'Content-Type': 'application/json' },
      },
    );

    return response.data;
  } catch (err: any) {
    return thunkApi.rejectWithValue(
      err.response?.data?.message ||
        err.response?.data?.error ||
        'Failed to complete registration',
    );
  }
});

// Send email verification OTP
export const sendVerificationEmail = createAsyncThunk<
  any,
  string,
  { rejectValue: string }
>('company/sendVerificationEmail', async (email, thunkApi) => {
  try {
    const response = await axios.post(
      `${BACKEND_URL}/api/companies/verify/send-email`,
      { email },
      {
        headers: { 'Content-Type': 'application/json' },
      },
    );

    return response.data;
  } catch (err: any) {
    return thunkApi.rejectWithValue(
      err.response?.data?.message ||
        'Failed to send verification email',
    );
  }
});

// Verify email OTP
export const verifyEmailOtp = createAsyncThunk<
  any,
  { email: string; otp: string },
  { rejectValue: string }
>('company/verifyEmailOtp', async ({ email, otp }, thunkApi) => {
  try {
    const response = await axios.post(
      `${BACKEND_URL}/api/companies/verify/email`,
      { email, otp },
      {
        headers: { 'Content-Type': 'application/json' },
      },
    );

    return response.data;
  } catch (err: any) {
    return thunkApi.rejectWithValue(
      err.response?.data?.message ||
        'Invalid or expired OTP',
    );
  }
});

// Resend OTP
export const resendVerificationOtp = createAsyncThunk<
  any,
  string,
  { rejectValue: string }
>('company/resendVerificationOtp', async (email, thunkApi) => {
  try {
    const response = await axios.post(
      `${BACKEND_URL}/api/companies/verify/resend`,
      { email },
      {
        headers: { 'Content-Type': 'application/json' },
      },
    );

    return response.data;
  } catch (err: any) {
    return thunkApi.rejectWithValue(
      err.response?.data?.message ||
        'Failed to resend verification email',
    );
  }
});

// Helper function to persist state to localStorage
const persistToLocalStorage = (state: CompanyRegistrationState) => {
  try {
    const stateToSave = {
      step: state.step,
      personalInfo: state.personalInfo,
      companyDetails: state.companyDetails,
      addresses: state.addresses,
      contacts: state.contacts,
      isRegistered: state.isRegistered,
      registeredEmail: state.registeredEmail,
      isEmailVerified: state.isEmailVerified,
    };
    localStorage.setItem('companyRegistration', JSON.stringify(stateToSave));
  } catch (error) {
    console.error('Failed to persist registration state:', error);
  }
};

const companyRegistrationSlice = createSlice({
  name: 'companyRegistration',
  initialState,
  reducers: {
    // Step management
    nextStep(state) {
      if (state.step < 4) {
        state.step += 1;
      }
      persistToLocalStorage(state);
    },
    prevStep(state) {
      if (state.step > 1) {
        state.step -= 1;
      }
      persistToLocalStorage(state);
    },
    setStep(state, action: PayloadAction<number>) {
      if (action.payload >= 1 && action.payload <= 4) {
        state.step = action.payload;
      }
      persistToLocalStorage(state);
    },

    // Update personal info fields
    updatePersonalField(
      state,
      action: PayloadAction<{ field: keyof PersonalInfo; value: string }>
    ) {
      const { field, value } = action.payload;
      state.personalInfo[field] = value;
      persistToLocalStorage(state);
    },

    // Update company details fields
    updateCompanyDetailsField(
      state,
      action: PayloadAction<{ field: keyof CompanyDetails; value: any }>
    ) {
      const { field, value } = action.payload;
      state.companyDetails[field] = value;
      persistToLocalStorage(state);
    },

    // Address management
    addAddress(state, action: PayloadAction<CompanyAddress>) {
      const newAddress = action.payload;
      if (newAddress.isPrimary) {
        state.addresses.forEach(addr => addr.isPrimary = false);
      }
      state.addresses.push(newAddress);
      persistToLocalStorage(state);
    },

    updateAddress(
      state,
      action: PayloadAction<{ index: number; address: CompanyAddress }>
    ) {
      const { index, address } = action.payload;
      if (address.isPrimary) {
        state.addresses.forEach(addr => addr.isPrimary = false);
      }
      state.addresses[index] = address;
      persistToLocalStorage(state);
    },

    removeAddress(state, action: PayloadAction<number>) {
      const removedAddress = state.addresses[action.payload];
      state.addresses.splice(action.payload, 1);
      
      // If we removed the primary address and there are other addresses, make the first one primary
      if (removedAddress.isPrimary && state.addresses.length > 0) {
        state.addresses[0].isPrimary = true;
      }
      
      persistToLocalStorage(state);
    },

    // Contact management
    addContact(state, action: PayloadAction<CompanyContact>) {
      const newContact = action.payload;
      if (newContact.isPrimary) {
        state.contacts.forEach(contact => contact.isPrimary = false);
      }
      state.contacts.push(newContact);
      persistToLocalStorage(state);
    },

    updateContact(
      state,
      action: PayloadAction<{ index: number; contact: CompanyContact }>
    ) {
      const { index, contact } = action.payload;
      if (contact.isPrimary) {
        state.contacts.forEach(c => c.isPrimary = false);
      }
      state.contacts[index] = contact;
      persistToLocalStorage(state);
    },

    removeContact(state, action: PayloadAction<number>) {
      const removedContact = state.contacts[action.payload];
      state.contacts.splice(action.payload, 1);
      
      // If we removed the primary contact and there are other contacts, make the first one primary
      if (removedContact.isPrimary && state.contacts.length > 0) {
        state.contacts[0].isPrimary = true;
      }
      
      persistToLocalStorage(state);
    },

    // Reset state
    resetRegistrationState(state) {
      try {
        localStorage.removeItem('companyRegistration');
      } catch {
        // ignore storage errors
      }
      Object.assign(state, initialState);
    },

    // Hydrate from localStorage
    hydrateRegistrationFromLocalStorage(state) {
      try {
        const stored = localStorage.getItem('companyRegistration');
        if (stored) {
          const parsed = JSON.parse(stored) as Partial<CompanyRegistrationState>;
          Object.assign(state, parsed);
        }
      } catch {
        // ignore
      }
    },

    // Email verification modal
    setShowEmailModal(state, action: PayloadAction<boolean>) {
      state.showEmailModal = action.payload;
    },

    // Set registered state
    setRegistered(state, action: PayloadAction<string>) {
      state.isRegistered = true;
      state.registeredEmail = action.payload;
      state.showEmailModal = false;
      persistToLocalStorage(state);
    },

    // Set email verified
    setEmailVerified(state) {
      state.isEmailVerified = true;
      state.isRegistered = true;
      state.registeredEmail = state.personalInfo.email;
      state.showEmailModal = false;
      persistToLocalStorage(state);
    },

    // Set logout
    setLogout(state) {
      try {
        localStorage.removeItem('companyRegistration');
      } catch {
        // ignore storage errors
      }
      Object.assign(state, initialState);
    }
  },
  extraReducers: (builder) => {
    builder
      // Complete Registration
      .addCase(completeCompanyRegistration.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(completeCompanyRegistration.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.showEmailModal = true;
        state.isRegistered = false; // Will be true after email verification
        state.registeredEmail = state.personalInfo.email;
        persistToLocalStorage(state);
      })
      .addCase(completeCompanyRegistration.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      })

      // Send Verification Email
      .addCase(sendVerificationEmail.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(sendVerificationEmail.fulfilled, (state) => {
        state.status = 'succeeded';
      })
      .addCase(sendVerificationEmail.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      })

      // Verify Email OTP
      .addCase(verifyEmailOtp.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(verifyEmailOtp.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.isEmailVerified = true;
        state.isRegistered = true;
        state.showEmailModal = false;
        persistToLocalStorage(state);
      })
      .addCase(verifyEmailOtp.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      })

      // Resend OTP
      .addCase(resendVerificationOtp.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(resendVerificationOtp.fulfilled, (state) => {
        state.status = 'succeeded';
      })
      .addCase(resendVerificationOtp.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      });
  },
});

export const {
  nextStep,
  prevStep,
  setStep,
  updatePersonalField,
  updateCompanyDetailsField,
  addAddress,
  updateAddress,
  removeAddress,
  addContact,
  updateContact,
  removeContact,
  resetRegistrationState,
  hydrateRegistrationFromLocalStorage,
  setShowEmailModal,
  setRegistered,
  setEmailVerified,
  setLogout,
} = companyRegistrationSlice.actions;

export default companyRegistrationSlice.reducer;