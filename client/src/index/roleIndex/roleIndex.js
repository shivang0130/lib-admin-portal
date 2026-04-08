//client/src/index/roleIndex/roleIndex.js

import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

/* ================= CREATE ROLE ================= */
export const createRole = createAsyncThunk(
  "role/createRole",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await axios.post(
        "http://localhost:3000/auth/roles",
        payload,
        { withCredentials: true }
      );
      return res.data.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to create role"
      );
    }
  }
);

/* ================= GET ALL ROLES ================= */
export const fetchRoles = createAsyncThunk(
  "role/fetchRoles",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get(
        "http://localhost:3000/auth/roles",
        { withCredentials: true }
      );
      return res.data.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch roles"
      );
    }
  }
);

/* ================= UPDATE ROLE ================= */
export const updateRole = createAsyncThunk(
  "role/updateRole",
  async ({ id, payload }, { rejectWithValue }) => {
    try {
      const res = await axios.put(
        `http://localhost:3000/auth/roles/${id}`,
        payload,
        { withCredentials: true }
      );
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message);
    }
  }
);

/* ================= DELETE ROLE ================= */
export const deleteRole = createAsyncThunk(
  "role/deleteRole",
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(
        `http://localhost:3000/auth/roles/${id}`,
        { withCredentials: true }
      );
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message);
    }
  }
);
