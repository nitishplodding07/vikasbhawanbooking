import React, { createContext, useContext, useEffect, useReducer } from "react";
import toast from "react-hot-toast";
import accountReducer from "../store/accountReducer";
import { AUTH_LOADING, LOGIN, LOGOUT, SET_USER } from "../store/actionType";
import { clearCookies, getCookie, setCookies } from "../utils/cookies";
import { clearSession, getSession, setSession } from "../utils/session";

type AuthContextType = {
  isLoggedIn: any;
  isInitialized: any;
  isAuthLoading: any;
  user: any;
  errors: any;
  login: (
    email: string,
    password: string,
    isLoggingIn: boolean,
    isSuper: boolean,
    userRole?: string,
  ) => Promise<void>;
  register: (email: string, password: string, name?: string) => Promise<void>;
  refreshUser: () => void;
  logout: () => void;
};

const initialState = {
  isLoggedIn: false,
  isInitialized: false,
  isAuthLoading: true,
  user: null,
  errors: null,
  refreshUser: async () => {},
  login: async () => {},
  logout: () => {},
  sendOtp: async () => {},
  loginWithOTP: async () => {},
  verifyOTP: async () => {},
  resetPassword: async () => {},
  updateProfile: () => {},
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(accountReducer, initialState);

  const refreshUser = async () => {
    dispatch({
      type: AUTH_LOADING,
      payload: true,
    });
    try {
      const token = getCookie() || getSession();

      if (token) {
        dispatch({
          type: SET_USER,
          payload: {
            isLoggedIn: true,
            user: {
              name: "John Doe",
              email: "john.doe@example.com",
              id: "12345",
              user_type: "admin",
            },
          },
        });
      } else {
        dispatch({
          type: LOGOUT,
        });
      }
    } catch (error) {
      console.error("Authentication error:", error);
      dispatch({
        type: LOGOUT,
      });
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const login = async (
    username: string,
    password: string,
    isLogin: boolean,
    isSuper: boolean,
    userRole?: string,
  ) => {
    try {
      const role = "admin";
      const payload = {
        username,
        password,
        isLogin,
        user_type: role,
        name: "Admin",
      };

      const token = "dummy-token-for-" + username + "-" + role;

      const res = {
        accessToken: token,
      };

      if (isLogin) {
        setCookies(res?.accessToken);
      } else {
        setSession(res?.accessToken);
      }
      dispatch({
        type: LOGIN,
        payload: {
          isLoggedIn: true,
          user: payload,
        },
      });
      return res;
    } catch (error: any) {
      toast.error(error?.message || "Login failed");
      throw error;
    }
  };

  const logout = () => {
    dispatch({
      type: AUTH_LOADING,
      payload: true,
    });
    clearCookies();
    clearSession();
    dispatch({ type: LOGOUT });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};
