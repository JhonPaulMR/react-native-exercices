import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Text, TextInput, View, StyleSheet } from "react-native";
import { Link } from "expo-router";

import Loading from "../components/Loading";
import StyledButton from "../components/StyledButton";
import useAuth from "../firebase/hooks/useAuth";
import createGlobalStyles from "../styles/globalStyles";
import { useAppContext } from "./context/AppContext";

export default function RegisterScreen() {
  const { registerUser, loading } = useAuth();
  const router = useRouter();
  const { theme } = useAppContext();
  const globalStyles = createGlobalStyles(theme);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      Alert.alert("Erro", "As senhas não coincidem.");
      return;
    }
    try {
      await registerUser(email, password);
      Alert.alert("Sucesso", "Usuário cadastrado! Faça o login.");
      router.back(); // Volta para a tela de login
    } catch (error: any) {
      Alert.alert("Erro no Cadastro", error.message || error.toString());
    }
  };

  if (loading) return <Loading />;

  const styles = StyleSheet.create({
    input: {
      ...globalStyles.input,
      backgroundColor: theme.background === "#1a1a1a" ? "#2a2a2a" : "white",
      marginBottom: 15,
      height: 45,
      paddingHorizontal: 15,
      fontSize: 16,
      borderColor: "#ccc",
    },
    button: {
      marginTop: 20,
      height: 45,
      justifyContent: "center",
      width: "80%",
      alignSelf: "center",
    },
    cancelButton: {
      backgroundColor: "#aaa",
      marginTop: 10,
    },
  });

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Cadastrar Novo Usuário</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor={theme.text}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Senha (mínimo 6 caracteres)"
        placeholderTextColor={theme.text}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <TextInput
        style={styles.input}
        placeholder="Confirmar Senha"
        placeholderTextColor={theme.text}
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
      />

      <StyledButton
        title="Cadastrar"
        onPress={handleRegister}
        style={styles.button}
        disabled={loading}
      />
      <StyledButton
        title="Voltar para Login"
        onPress={() => router.back()}
        style={[styles.button, styles.cancelButton]}
      />
    </View>
  );
}
