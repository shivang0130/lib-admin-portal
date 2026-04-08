// client/src/reducer/portalReducer/portalReducer.jsx

import { createReducer } from "@reduxjs/toolkit";

const initialState = {
  activeNav: "Dashboard",
  activeTab: null,              // 👈 NEW
  showAddEmployeeForm: false,
  showAddRoleModal: false,
  sidebarCollapsed: false,
  editingRole: null,
};

const portalReducer = createReducer(initialState, (builder) => {
  builder
    // NAV CHANGE
    .addCase("ui/setActiveNav", (state, action) => {
      state.activeNav = action.payload;
      state.showAddEmployeeForm = false;
      state.showAddRoleModal = false;

      // 👇 SET DEFAULT TAB BASED ON NAV
      if (action.payload === "Employee") {
        state.activeTab = "all";
      } else if (action.payload === "Settings") {
        state.activeTab = "role";
      } else {
        state.activeTab = null;
      }
    })


    // TAB CHANGE
    .addCase("ui/setActiveTab", (state, action) => {
      state.activeTab = action.payload;
    })

    // EMPLOYEE MODAL
    .addCase("ui/showAddEmployeeForm", (state) => {
      state.showAddEmployeeForm = true;
    })
    .addCase("ui/hideAddEmployeeForm", (state) => {
      state.showAddEmployeeForm = false;
    })


    // ROLE MODAL
    .addCase("ui/showAddRoleModal", (state, action) => {
      state.showAddRoleModal = true;
      state.editingRole = action.payload || null; // 👈 role or null
    })
    .addCase("ui/hideAddRoleModal", (state) => {
      state.showAddRoleModal = false;
      state.editingRole = null;
    })

    .addCase("ui/setEditingRole", (state, action) => {
      state.editingRole = action.payload;
    })

    .addCase("ui/clearEditingRole", (state) => {
      state.editingRole = null;
    })


    // ================= SIDEBAR =================
    .addCase("ui/toggleSidebar", (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    })
    .addCase("ui/expandSidebar", (state) => {
      state.sidebarCollapsed = false;
    })
    .addCase("ui/collapseSidebar", (state) => {
      state.sidebarCollapsed = true;
    });
});

export default portalReducer;
