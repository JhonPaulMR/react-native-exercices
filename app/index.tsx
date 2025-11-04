import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Text, TextInput, View } from "react-native";
import { Link } from "expo-router";

import Loading from "../components/Loading";
import StyledButton from "../components/StyledButton";
import useAuth from "../firebase/hooks/useAuth";
import createGlobalStyles from "../styles/globalStyles";
import { useAppContext } from "./context/AppContext";

export default function _screen() {
  const { user, login, loading } = useAuth();
  const router = useRouter();
  const { theme } = useAppContext();
  const globalStyles = createGlobalStyles(theme);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (user) {
      router.replace("/home/");
    }
  }, [user]);

  if (loading) return <Loading />;

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>
        simple-firestore-hooks expo example
      </Text>
      <Text style={{ color: theme.text }}>Before start: check Readme.md for setup details!</Text>
      <Text style={{ color: theme.text }}>login with email: user@example.com, password: 123456</Text>

      <TextInput
        style={globalStyles.input}
        value={email}
        onChangeText={setEmail}
        placeholderTextColor={theme.text}
      />
      <TextInput
        style={globalStyles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholderTextColor={theme.text}
      />

      <StyledButton
        title="Login"
        onPress={async () => {
          try {
            await login(email, password);
            router.push("/home/");
          } catch (error: any) {
            Alert.alert("Login error", error.toString());
          }
        }}
        style={{ marginTop: 12, marginBottom: 10 }}
      />
      <Link href="/register" asChild>
        <StyledButton
          title="Não tem conta? Cadastre-se"
          style={{
            backgroundColor: "gray",
            width: "80%",
            alignSelf: "center",
            height: 45,
            justifyContent: "center",
          }}
        />
      </Link>
    </View>
  );
}
