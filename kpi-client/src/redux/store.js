import { configureStore } from "@reduxjs/toolkit";
import flowchartReducer from "./flowchartSlice";

export default configureStore({
  reducer: {
    flowchart: flowchartReducer,
  },
});
