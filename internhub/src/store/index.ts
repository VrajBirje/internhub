import { configureStore } from "@reduxjs/toolkit";
import type { TypedUseSelectorHook } from "react-redux";
import { useDispatch, useSelector } from "react-redux";

import studentRegistrationReducer, {
  hydrateRegistrationFromLocalStorage as hydrateStudentRegistration,
} from "./studentSlice";

import authReducer, {
  hydrateAuthFromStorage,
} from "./authSlice";

import companyRegistrationReducer, {
  hydrateRegistrationFromLocalStorage as hydrateCompanyRegistration,
} from "./companyRegistrationSlice";

import companyReducer from './CompanySlice';

import adminReducer from "./adminSlice"

import internshipReducer from "./InternshipSlice";

import studentDashboardReducer from "./studentDashboardSlice";

import studentInternshipReducer from "./studentInternshipSlice";

import studentApplicationReducer from "./studentApplicationSlice";

import companyApplicationReducer from "./companyApplicationSlice";

/* ================= STORE ================= */

export const store = configureStore({
  reducer: {
    studentRegistration: studentRegistrationReducer,
    auth: authReducer,
    companyRegistration: companyRegistrationReducer,
    company: companyReducer,
    admin: adminReducer,
    internships: internshipReducer,
    studentDashboard: studentDashboardReducer,
    studentInternships: studentInternshipReducer,
    studentApplications: studentApplicationReducer,
    companyApplications: companyApplicationReducer,
  },
});

/* ================= HYDRATE ON APP START ================= */

export const initializeStore = () => {
  try {
    store.dispatch(hydrateStudentRegistration());
    store.dispatch(hydrateAuthFromStorage());
    store.dispatch(hydrateCompanyRegistration());
  } catch (error) {
    console.error("Failed to hydrate store:", error);
  }
};

/* ================= TYPES ================= */

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

/* ================= HOOKS ================= */

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;