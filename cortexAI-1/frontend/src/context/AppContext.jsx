import { createContext, useContext } from "react";
import api from "../utils/axios";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const getCurrentUser = async () => {
    try {
      const { data } = await api.get("/api/me");
      return data;
    } catch (error) {
      console.log(error.message);
      return null;
    }
  };

  const value = {
    getCurrentUser,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  return useContext(AppContext);
};
