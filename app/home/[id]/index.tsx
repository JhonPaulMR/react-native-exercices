// expo-example/app/home/[id]/index.tsx
import { Stack, useGlobalSearchParams, useRouter } from "expo-router"; // Adicionar useRouter
import { useState } from "react"; // Adicionar useState
import { Alert, Text, View, StyleSheet, ScrollView } from "react-native"; // Adicionar StyleSheet, ScrollView

import HeaderRight from "../../../components/HeaderRight"; //
import Loading from "../../../components/Loading"; //
import StyledButton from "../../../components/StyledButton"; //
import BookForm from "../../../components/BookForm"; // Importar BookForm
import useDocument from "../../../firebase/hooks/useDocument"; //
import createGlobalStyles from "../../../styles/globalStyles"; //
import Book from "../../../types/Book"; //
import { useAppContext } from "../../context/AppContext";

export default function BookDetails() {
  const { id } = useGlobalSearchParams();
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false); // Estado para modo de edição
  const [isSubmitting, setIsSubmitting] = useState(false); // Estado para loading do submit
  const { theme } = useAppContext();
  const globalStyles = createGlobalStyles(theme);

  const {
    data: book,
    loading: docLoading,
    upsert, //
    refresh, // Adicionado refresh para atualizar após salvar
  } = useDocument<Book>("books", id as string, true); //

  const handleUpdateBook = async (bookData: Omit<Book, "id">) => {
    if (!book || !book.id) return; // Segurança extra
    setIsSubmitting(true);
    try {
      await upsert({ ...bookData, id: book.id }); // Usa upsert para atualizar
      await refresh(); // Atualiza os dados locais
      Alert.alert("Sucesso", "Livro atualizado!");
      setIsEditing(false); // Sai do modo de edição
    } catch (error: any) {
      Alert.alert("Erro ao Atualizar", error.message || error.toString());
    } finally {
      setIsSubmitting(false);
    }
  };

  const isLoading = docLoading || isSubmitting;

  const styles = StyleSheet.create({
    container: {
      flexGrow: 1,
      alignItems: "center",
      justifyContent: "center",
      padding: 24,
      backgroundColor: theme.background,
    },
    detailsContainer: {
      width: "100%",
      padding: 20,
      backgroundColor: theme.background === "#1a1a1a" ? "#2a2a2a" : "#fff",
      borderRadius: 8,
      alignItems: "center",
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.23,
      shadowRadius: 2.62,
      elevation: 4,
    },
    detailText: {
      fontSize: 16,
      marginBottom: 8,
      color: theme.text,
      alignSelf: "flex-start",
      width: "100%",
    },
    label: {
      fontWeight: "bold",
      color: theme.primary,
    },
  });

  if (docLoading && !book) return <Loading />; // Mostra loading inicial
  if (!book && !docLoading) return <Text style={{ color: theme.text }}>Livro não encontrado.</Text>; // Caso não encontre o livro

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Stack.Screen
        options={{
          title: isEditing ? "Editando Livro" : "Detalhes do Livro", // Título dinâmico
          headerRight: () => <HeaderRight />, //
        }}
      />

      {isLoading && <Loading />}

      {!isEditing ? (
        // --- MODO VISUALIZAÇÃO ---
        <View style={styles.detailsContainer}>
          <Text style={globalStyles.title}>Detalhes do Livro</Text>
          <Text style={styles.detailText}>
            <Text style={styles.label}>ID:</Text> {book?.id}
          </Text>
          <Text style={styles.detailText}>
            <Text style={styles.label}>Título:</Text> {book?.title}
          </Text>
          <Text style={styles.detailText}>
            <Text style={styles.label}>Autor:</Text> {book?.author}
          </Text>
          <Text style={styles.detailText}>
            <Text style={styles.label}>Páginas:</Text> {book?.pages}
          </Text>

          <StyledButton
            title="Editar Livro"
            onPress={() => setIsEditing(true)}
            style={{ marginTop: 20 }}
          />
          <StyledButton
            title="Voltar"
            onPress={() => router.back()}
            style={{ marginTop: 10, backgroundColor: "#aaa" }}
          />
        </View>
      ) : (
        // --- MODO EDIÇÃO ---
        <BookForm
          onSubmit={handleUpdateBook}
          onCancel={() => setIsEditing(false)}
          initialData={book} // Passa os dados atuais para o form
          submitButtonText="Salvar Alterações"
          isLoading={isSubmitting} //
        />
      )}
    </ScrollView>
  );
}
