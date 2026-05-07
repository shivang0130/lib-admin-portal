// client/src/reducer/employeeReducer/employeeReducer.js

import { createReducer } from "@reduxjs/toolkit";
import {
  fetchEmployees,
  addEmployee,
  fetchEmployeeScopes,
  assignEmployeeRole,
  removeEmployeeScope
} from "../../index/employeeIndex/employeeIndex";

const initialState = {
  list: [],
  scopes: [],   // 👈 ADD THIS
  loading: false,
  error: null,
  addSuccess: false,
};

const employeeReducer = createReducer(initialState, (builder) => {
  builder
    /* ================= FETCH EMPLOYEES ================= */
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

    /* ================= ADD EMPLOYEE ================= */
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
    })

    /* ================= FETCH SCOPES ================= */
    .addCase(fetchEmployeeScopes.fulfilled, (state, action) => {
      state.scopes = action.payload || [];
    })

    /* ================= ASSIGN ROLE ================= */
    .addCase(assignEmployeeRole.fulfilled, (state, action) => {
      // optional: push new role immediately (optimistic UI)
      state.scopes.push(action.payload);
    })

    /* ================= REMOVE ROLE ================= */
    .addCase(removeEmployeeScope.fulfilled, (state, action) => {
      state.scopes = state.scopes.filter(
        (scope) => scope.id !== action.payload
      );
    });
});

export default employeeReducer;