import { Stack } from "expo-router";
import { useAppContext } from "../context/AppContext";
import HeaderRight from "../../components/HeaderRight";

export default function DefaultLayout() {
  const { theme, themeName } = useAppContext();

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: themeName === "dark" ? "#1a1a1a" : "#ffffff",
        },
        headerTintColor: theme.text,
        headerTitleStyle: {
          fontWeight: "bold",
          color: theme.textTitle,
        },
        headerRight: () => <HeaderRight />,
      }}
    />
  );
}
