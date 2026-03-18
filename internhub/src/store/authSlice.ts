import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

const BACKEND_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

/* ================= TYPES ================= */

export interface AuthUser {
  id: string;
  username: string;
  email: string;
  userType: "student" | "company" | "superadmin";
}

export interface AuthState {
  token: string | null;
  user: AuthUser | null;
  registrationStep: number | null;
  profileCompletion: number | null;
  isRegistrationComplete: boolean;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

/* ================= INITIAL STATE ================= */

const initialState: AuthState = {
  token: null,
  user: null,
  registrationStep: null,
  profileCompletion: null,
  isRegistrationComplete: false,
  status: "idle",
  error: null,
};

/* ================= LOGIN THUNK ================= */

export const loginUser = createAsyncThunk<
  any,
  { identifier: string; password: string },
  { rejectValue: string }
>("auth/login", async (payload, thunkApi) => {
  try {
    const response = await axios.post(
      `${BACKEND_URL}/api/auth/login`,
      payload,
      { headers: { "Content-Type": "application/json" } }
    );

    return response.data;
  } catch (err: any) {
    return thunkApi.rejectWithValue(
      err.response?.data?.message || "Login failed"
    );
  }
});

/* ================= SLICE ================= */

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    hydrateAuthFromStorage(state) {
      try {
        const stored = localStorage.getItem("auth");
        if (stored) {
          const data = JSON.parse(stored);
          Object.assign(state, data);
          // Ensure status is set correctly when hydrating
          if (data.token && data.user) {
            state.status = "succeeded";
          }
        }
      } catch {
        state.status = "failed";
      }
    },
    logout(state) {
      localStorage.removeItem("auth");
      Object.assign(state, initialState);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action: PayloadAction<any>) => {
        const { token, user, registrationStep, profileCompletion, isRegistrationComplete } =
          action.payload.data;

        state.status = "succeeded";
        state.token = token;
        state.user = user;
        state.registrationStep = registrationStep;
        state.profileCompletion = profileCompletion;
        state.isRegistrationComplete = isRegistrationComplete;

        localStorage.setItem(
          "auth",
          JSON.stringify({
            token,
            user,
            registrationStep,
            profileCompletion,
            isRegistrationComplete,
          })
        );
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Login failed";
      });
  },
});

export const { hydrateAuthFromStorage, logout } = authSlice.actions;
export default authSlice.reducer;
