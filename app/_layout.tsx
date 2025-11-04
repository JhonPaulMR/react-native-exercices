import { Slot } from "expo-router";
import AppContextProvider from "./context/AppContext";

export default function _layout() {
  return (
    <AppContextProvider>
      <Slot />
    </AppContextProvider>
  );
}
