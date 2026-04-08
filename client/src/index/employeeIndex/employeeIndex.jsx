// client/src/index/employeeIndex/employeeIndex.js

import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

/* ================= FETCH EMPLOYEES ================= */
export const fetchEmployees = createAsyncThunk(
  "employee/fetchEmployees",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get(
        "http://localhost:3000/auth/employees",
        { withCredentials: true }
      );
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
      const res = await axios.post(
        "http://localhost:3000/auth/addemployee",
        employeeData,
        { withCredentials: true }
      );

      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to add employee"
      );
    }
  }
);


export const assignEmployeeRole = createAsyncThunk(
  "employee/assignRole",
  async ({ employeeId, payload }, { rejectWithValue }) => {
    try {
      const res = await axios.post(
        `http://localhost:3000/auth/employees/${employeeId}/roles`,
        payload,
        { withCredentials: true }
      );
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message);
    }
  }
);

export const fetchEmployeeScopes = createAsyncThunk(
  "employee/fetchScopes",
  async (employeeId, { rejectWithValue }) => {
    try {
      const res = await axios.get(
        `http://localhost:3000/auth/employees/${employeeId}/roles`,
        { withCredentials: true }
      );
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message);
    }
  }
);

export const removeEmployeeScope = createAsyncThunk(
  "employee/removeScope",
  async (scopeId, { rejectWithValue }) => {
    try {
      await axios.delete(
        `http://localhost:3000/auth/employees/roles/${scopeId}`,
        { withCredentials: true }
      );
      return scopeId;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message);
    }
  }
);