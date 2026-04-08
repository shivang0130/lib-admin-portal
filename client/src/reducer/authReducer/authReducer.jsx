import { createReducer } from "@reduxjs/toolkit";
import { signUp, checkAuth, login } from "../../index/authIndex/authIndex";

const initialState = {
  signedUp: false,
  signedIn: false,
  loading: false,
  error: null,
  popup: null,
  user: null,
};

const authReducer = createReducer(initialState, (builder) => {
  // SIGNUP
  builder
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
    });

  // CHECK AUTH
  builder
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
    });

  // LOGIN
  builder
    .addCase(login.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(login.fulfilled, (state, action) => {
      state.loading = false;
      state.signedIn = true;
      state.user = action.payload.user;

      // Temp JWT storage — later we move to httpOnly cookie strategy
      localStorage.setItem("accessToken", action.payload.accessToken);
    })
    .addCase(login.rejected, (state, action) => {
      state.loading = false;
      state.signedIn = false;
      state.error = action.payload;
    });
});

export default authReducer;
