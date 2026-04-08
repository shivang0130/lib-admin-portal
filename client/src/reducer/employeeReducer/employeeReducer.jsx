// client/src/reducer/employeeReducer/employeeReducer.js

import { createReducer } from "@reduxjs/toolkit";
import { fetchEmployees, addEmployee } from "../../index/employeeIndex/employeeIndex";

const initialState = {
  list: [],
  loading: false,
  error: null,
  addSuccess: false,
};

const employeeReducer = createReducer(initialState, (builder) => {
  builder
    /* ================= FETCH ================= */
    .addCase(fetchEmployees.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(fetchEmployees.fulfilled, (state, action) => {
      state.loading = false;
      state.list = action.payload;
    })
    .addCase(fetchEmployees.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })

    /* ================= ADD ================= */
    .addCase(addEmployee.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.addSuccess = false;
    })
    .addCase(addEmployee.fulfilled, (state) => {
      state.loading = false;
      state.addSuccess = true;
    })
    .addCase(addEmployee.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
});

export default employeeReducer;
