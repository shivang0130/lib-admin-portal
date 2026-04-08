//client/src/reducer/roleReducer/roleReducer.jsx

import { createReducer } from "@reduxjs/toolkit";
import { createRole, fetchRoles, updateRole, deleteRole } from "../../index/roleIndex/roleIndex";

const initialState = {
  list: [],
  loading: false,
  error: null,
};

const roleReducer = createReducer(initialState, (builder) => {
  builder
    /* ================= FETCH ROLES ================= */
    .addCase(fetchRoles.pending, (state) => {
      state.loading = true;
    })
    .addCase(fetchRoles.fulfilled, (state, action) => {
      state.loading = false;
      state.list = action.payload;
    })
    .addCase(fetchRoles.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })

    /* ================= CREATE ROLE ================= */
    .addCase(createRole.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(createRole.fulfilled, (state, action) => {
      state.loading = false;
      state.list.push(action.payload); // optimistic update
    })
    .addCase(createRole.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })

    .addCase(updateRole.fulfilled, (state, action) => {
      const index = state.list.findIndex(r => r.id === action.payload.id);
      if (index !== -1) state.list[index] = action.payload;
    })

    .addCase(deleteRole.fulfilled, (state, action) => {
      state.list = state.list.filter(r => r.id !== action.payload);
    });

});

export default roleReducer;

