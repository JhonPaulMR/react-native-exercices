import React, { useState, useEffect } from "react";
import { View, TextInput, StyleSheet, Text } from "react-native";
import StyledButton from "./StyledButton";
import createGlobalStyles from "../styles/globalStyles";
import Book from "../types/Book"; // Importa o tipo Book
import { useAppContext } from "../app/context/AppContext";

interface BookFormProps {
  onSubmit: (bookData: Omit<Book, "id">) => Promise<void>;
  onCancel: () => void;
  initialData?: Book;
  submitButtonText?: string;
  isLoading?: boolean;
}

export default function BookForm({
  onSubmit,
  onCancel,
  initialData,
  submitButtonText = "Salvar",
  isLoading = false,
}: BookFormProps) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [pages, setPages] = useState("");
  const { theme } = useAppContext();
  const globalStyles = createGlobalStyles(theme);

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || ""); //
      setAuthor(initialData.author || ""); //
      setPages(initialData.pages?.toString() || ""); //
    }
  }, [initialData]);

  const handleSubmit = () => {
    const pagesNumber = parseInt(pages, 10);
    if (!title || !author || isNaN(pagesNumber) || pagesNumber <= 0) {
      alert("Por favor, preencha todos os campos corretamente.");
      return;
    }
    onSubmit({ title, author, pages: pagesNumber });
  };

  const styles = StyleSheet.create({
    formContainer: {
      width: "100%",
      padding: 20,
      backgroundColor: theme.background === "#1a1a1a" ? "#2a2a2a" : "#fff",
      borderRadius: 8,
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.23,
      shadowRadius: 2.62,
      elevation: 4,
      marginBottom: 20,
    },
    input: {
      ...globalStyles.input,
      marginBottom: 15,
      height: 45,
      paddingHorizontal: 15,
      fontSize: 16,
      borderColor: "#ccc",
      backgroundColor: theme.background === "#1a1a1a" ? "#333" : "#f9f9f9",
    },
    buttonRow: {
      flexDirection: "row",
      justifyContent: "space-around",
      marginTop: 20,
    },
    button: {
      flex: 1,
      marginHorizontal: 5,
      height: 45,
      justifyContent: "center",
    },
    submitButton: {
      // Estilo padrão do globalStyles.button já é azul
    },
    cancelButton: {
      backgroundColor: "#aaa",
    },
  });

  return (
    <View style={styles.formContainer}>
      <Text style={globalStyles.title}>Detalhes do Livro</Text>
      <TextInput
        style={styles.input}
        placeholder="Título"
        placeholderTextColor={theme.text}
        value={title}
        onChangeText={setTitle}
        editable={!isLoading}
      />
      <TextInput
        style={styles.input}
        placeholder="Autor"
        placeholderTextColor={theme.text}
        value={author}
        onChangeText={setAuthor}
        editable={!isLoading}
      />
      <TextInput
        style={styles.input}
        placeholder="Número de Páginas"
        placeholderTextColor={theme.text}
        value={pages}
        onChangeText={setPages}
        keyboardType="numeric"
        editable={!isLoading}
      />
      <View style={styles.buttonRow}>
        <StyledButton
          title={submitButtonText}
          onPress={handleSubmit}
          style={[styles.button, styles.submitButton]}
          disabled={isLoading}
        />
        <StyledButton
          title="Cancelar"
          onPress={onCancel}
          style={[styles.button, styles.cancelButton]}
          disabled={isLoading}
        />
      </View>
    </View>
  );
}
