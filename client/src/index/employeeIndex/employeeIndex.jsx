// client/src/index/employeeIndex/employeeIndex.js

import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";

/* ================= FETCH EMPLOYEES ================= */
export const fetchEmployees = createAsyncThunk(
  "employee/fetchEmployees",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/auth/employees");
      return res.data.data || [];
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch employees"
      );
    }
  }
);

/* ================= ADD EMPLOYEE ================= */
export const addEmployee = createAsyncThunk(
  "employee/addEmployee",
  async (employeeData, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post(
        "/auth/addemployee",
        employeeData
      );
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to add employee"
      );
    }
  }
);

/* ================= ASSIGN ROLE ================= */
export const assignEmployeeRole = createAsyncThunk(
  "employee/assignRole",
  async ({ employeeId, payload }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post(
        `/auth/employees/${employeeId}/roles`,
        payload
      );
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message);
    }
  }
);

/* ================= FETCH SCOPES ================= */
export const fetchEmployeeScopes = createAsyncThunk(
  "employee/fetchScopes",
  async (employeeId, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(
        `/auth/employees/${employeeId}/roles`
      );
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message);
    }
  }
);

/* ================= REMOVE SCOPE ================= */
export const removeEmployeeScope = createAsyncThunk(
  "employee/removeScope",
  async (scopeId, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(
        `/auth/employees/roles/${scopeId}`
      );
      return scopeId;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message);
    }
  }
);