//client/src/component/app/store.js

import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../../reducer/authReducer/authReducer";
import uiReducer from "../../reducer/portalReducer/portalReducer";
import employeeReducer from "../../reducer/employeeReducer/employeeReducer";
import roleReducer from "../../reducer/roleReducer/roleReducer";


const store = configureStore({
  reducer: {
    auth: authReducer,
    ui: uiReducer,
    role: roleReducer,
    employee: employeeReducer,
  }
});

export default store;
