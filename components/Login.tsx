import { Text, View, StyleSheet, TextInput, Button } from "react-native";
import React, { Component } from "react";

export default function Login() {
  const [user, onUserChangeText] = React.useState("");
  const [password, onPasswordChangeText] = React.useState("");

  const handleSubmit = () =>
    console.log("User: " + user + " - Password: " + password);

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        onChangeText={onUserChangeText}
        value={user}
        placeholder="Username"
      />
      <TextInput
        style={styles.input}
        onChangeText={onPasswordChangeText}
        value={password}
        placeholder="Password"
        secureTextEntry
      />
      <Button title="Submit" color="#000000" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
});
