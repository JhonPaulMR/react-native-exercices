import React, { useState } from "react";
import { View, Alert, StyleSheet } from "react-native";
import { Stack, useRouter } from "expo-router";
import BookForm from "../../components/BookForm"; //
import useCollection from "../../firebase/hooks/useCollection"; //
import Book from "../../types/Book"; //
import Loading from "../../components/Loading"; //
import { useAppContext } from "../context/AppContext";

export default function NewBookScreen() {
  const router = useRouter();
  const {
    create,
    refreshData,
    loading: collectionLoading,
  } = useCollection<Book>("books", false); // Não precache aqui
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { theme } = useAppContext();

  const handleCreateBook = async (bookData: Omit<Book, "id">) => {
    setIsSubmitting(true);
    try {
      await create(bookData); //
      await refreshData(); // Opcional: Atualiza a lista na tela Home se necessário imediatamente
      Alert.alert("Sucesso", "Livro criado com sucesso!");
      router.back(); // Volta para a tela anterior (Home)
    } catch (error: any) {
      Alert.alert("Erro ao Criar", error.message || error.toString());
      setIsSubmitting(false);
    }
    // Não precisa setar isSubmitting para false no sucesso, pois a tela será desmontada
  };

  const handleCancel = () => {
    router.back();
  };

  const isLoading = collectionLoading || isSubmitting;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 20,
      justifyContent: "center",
      backgroundColor: theme.background,
    },
  });

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Novo Livro" }} />
      {isLoading && <Loading />}
      <BookForm
        onSubmit={handleCreateBook}
        onCancel={handleCancel}
        submitButtonText="Criar Livro"
        isLoading={isLoading} //
      />
    </View>
  );
}
