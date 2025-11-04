import { View, Text, ColorValue } from "react-native";
import React, {
  createContext,
  PropsWithChildren,
  useContext,
  useState,
} from "react";
import { colors } from "./colors";

export type ThemeColors = {
  background: string;
  text: string;
  textTitle: string;
  textBtn: string;
  primary: string;
  button: string;
  buttonDelete: string;
};

export type AppContextProps = {
  theme: ThemeColors;
  themeName: "light" | "dark";
  toogleTheme: () => void;
};

export const AppContext = createContext<AppContextProps | undefined>(undefined);

export default function AppContextProvider({ children }: PropsWithChildren) {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  const appContext: AppContextProps = {
    theme: colors[theme],
    themeName: theme,
    toogleTheme: toggleTheme,
  };
  return (
    <AppContext.Provider value={appContext}>{children}</AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (context === undefined) {
    throw new Error("useTheme must be used inside AppContextProvider!");
  }

  return context;
}
