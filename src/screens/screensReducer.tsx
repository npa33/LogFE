import { combineReducers } from "redux";
import logsReducer from "./logs/slice";

const screenReducer = combineReducers({
  logs: logsReducer,
});
export default screenReducer;
