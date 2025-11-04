import { useRouter } from "expo-router";
import { Alert, Text, TouchableOpacity, View } from "react-native";

import useAuth from "../firebase/hooks/useAuth";
import StyledButton from "./StyledButton";
import { useAppContext } from "../app/context/AppContext";

export default function HeaderRight() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { themeName, toogleTheme, theme } = useAppContext();

  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 8, paddingRight: 8 }}>
      <TouchableOpacity
        onPress={toogleTheme}
        style={{
          padding: 8,
          backgroundColor: themeName === "light" ? "#333" : "#fff",
          borderRadius: 6,
        }}
      >
        <Text style={{ fontSize: 18 }}>{themeName === "light" ? "🌙" : "☀️"}</Text>
      </TouchableOpacity>
      <Text style={{ color: theme.text, fontSize: 14 }}>{user?.email}</Text>
      <StyledButton
        onPress={async () => {
          try {
            await logout();
            router.replace("/");
          } catch (error: any) {
            Alert.alert("Logout error", error.toString());
          }
        }}
        title={"Logout"}
        style={{ 
          width: "auto", 
          marginLeft: 4,
          paddingHorizontal: 16,
          paddingVertical: 8,
          height: 36,
          marginTop: 0
        }}
      />
    </View>
  );
}
