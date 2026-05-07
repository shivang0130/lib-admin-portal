import { createReducer, createAction } from "@reduxjs/toolkit";
import { signUp, checkAuth, login } from "../../index/authIndex/authIndex";

/* ================= LOGOUT ACTION ================= */
export const logout = createAction("auth/logout");

/* ================= INITIAL STATE ================= */
const initialState = {
  signedUp: false,
  signedIn: false,
  loading: false,
  error: null,
  popup: null,
  user: null,
};

/* ================= REDUCER ================= */
const authReducer = createReducer(initialState, (builder) => {
  builder

    /* ================= SIGNUP ================= */
    .addCase(signUp.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(signUp.fulfilled, (state, action) => {
      state.signedUp = true;
      state.loading = false;
      state.error = null;
      state.user = action.payload;
      state.popup = "SignUp Successfully";
    })
    .addCase(signUp.rejected, (state, action) => {
      state.loading = false;
      state.signedUp = false;
      state.error = action.payload || "Failed to SignUp";
      state.popup = "Failed to SignUp";
    })

    /* ================= CHECK AUTH ================= */
    .addCase(checkAuth.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(checkAuth.fulfilled, (state, action) => {
      state.loading = false;
      state.signedIn = true;
      state.user = action.payload;
    })
    .addCase(checkAuth.rejected, (state, action) => {
      state.loading = false;
      state.signedIn = false;
      state.error = action.payload;
    })

    /* ================= LOGIN ================= */
    .addCase(login.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(login.fulfilled, (state, action) => {
      state.loading = false;
      state.signedIn = true;
      state.user = action.payload.user;

      // ✅ Store token
      localStorage.setItem("accessToken", action.payload.accessToken);
    })
    .addCase(login.rejected, (state, action) => {
      state.loading = false;
      state.signedIn = false;
      state.error = action.payload;
    })

    /* ================= LOGOUT ================= */
    .addCase(logout, (state) => {
      // Reset everything cleanly
      state.signedUp = false;
      state.signedIn = false;
      state.loading = false;
      state.error = null;
      state.popup = null;
      state.user = null;

      // 🔥 Remove token (critical)
      localStorage.removeItem("accessToken");
    });
});

export default authReducer;