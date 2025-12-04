import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import Config from "../constant";
import { IUserInfo, LoginForm } from "../models/user";
import { login, logOut } from "../services/auth";
import { showToast } from "../utils";
import { setLoadingAction } from "./commonSlice";
export interface AuthState {
  userInfo: IUserInfo;
}

const initialState: AuthState = {
  userInfo: {
    email: "",
    password: "",
    access_token: "",
    userId: undefined,
    firstName: "",
    fullName: "",
    id: 0,
    isActive: false,
    lastName: "",
    phoneNumber: "",
  },
};

export const signInAction = createAsyncThunk(
  "auth/signInAction",
  async (loginForm: LoginForm, { dispatch }) => {
    try {
      dispatch(setLoadingAction(true));
      const response = await login(loginForm);
      if (response) {
        const accessToken = "MES dm1jbWVzOnZtY21lcw==";
        localStorage.setItem(Config.TOKEN, accessToken);
        const userInfo: IUserInfo = {
          username: loginForm?.userName,
          password: loginForm?.passWord
        };

        dispatch(setUserInfoAction({ access_token: "MES dm1jbWVzOnZtY21lcw==", ...userInfo }));
        dispatch(setLoadingAction(false));
        return response;
      }
      dispatch(setLoadingAction(false));
      showToast("Đăng nhập không thành công", "error");
    } catch (error) {
      dispatch(setLoadingAction(false));
    }
  }
);

export const signOutAction = createAsyncThunk(
  "auth/signOutAction",
  async (_, { dispatch }) => {
    try {
      dispatch(setLoadingAction(true));
      await logOut();
      dispatch(setLoadingAction(false));
    } catch (error) {
      dispatch(setLoadingAction(false));
    }
  }
);

export const AuthSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUserInfoAction: (state, action: PayloadAction<IUserInfo>) => {
      state.userInfo = action.payload;
    },
    resetUserInfoAction: (state) => {
      state.userInfo = initialState.userInfo;
    },
  },
});

export const { setUserInfoAction, resetUserInfoAction } = AuthSlice.actions;

export default AuthSlice.reducer;
