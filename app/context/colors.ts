import { ThemeColors } from "./AppContext";

const light: ThemeColors = {
  background: "#f0f0f0",
  text: "#333",
  textTitle: "#1a1a1a",
  textBtn: "#ffffff",
  primary: "darkblue",
  button: "darkblue",
  buttonDelete: "darkred",
};

const dark: ThemeColors = {
  background: "#1a1a1a",
  text: "#e0e0e0",
  textTitle: "#ffffff",
  textBtn: "#ffffff",
  primary: "#3678c4ff",
  button: "#2a69b1ff",
  buttonDelete: "#ac2a1cff",
};

export const colors = {
  light: light,
  dark: dark,
};
