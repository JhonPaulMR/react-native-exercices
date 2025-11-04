import { useRouter } from "expo-router";
import { Alert, Text, View } from "react-native";
import { StyleSheet } from "react-native"; // Adicionar StyleSheet

import Book from "../types/Book";
import StyledButton from "./StyledButton";
import { useAppContext } from "../app/context/AppContext";

interface ViewBookProps {
  book: Book;
  onDelete: Function;
}

export default function ViewBook({ book, onDelete }: ViewBookProps) {
  const router = useRouter();
  const { theme } = useAppContext();

  const styles = StyleSheet.create({
    bookContainer: {
      backgroundColor: theme.background === "#1a1a1a" ? "#2a2a2a" : "white",
      padding: 15,
      marginVertical: 8,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: theme.background === "#1a1a1a" ? "#444" : "#eee",
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.2,
      shadowRadius: 1.41,
      elevation: 2,
    },
    bookId: {
      fontSize: 12,
      color: "#888",
      marginBottom: 5,
    },
    bookTitle: {
      fontSize: 18,
      fontWeight: "bold",
      marginBottom: 5,
      color: theme.primary,
    },
    bookInfo: {
      fontSize: 14,
      color: theme.text,
      marginBottom: 3,
    },
    buttonRow: {
      flexDirection: "row",
      marginTop: 15,
      justifyContent: "space-between",
    },
    button: {
      flex: 1,
      marginHorizontal: 4,
      height: 40,
      justifyContent: "center",
    },
    viewButton: {
      // A cor padrão já é azul
    },
    deleteButton: {
      backgroundColor: theme.buttonDelete,
    },
  });

  return (
    // Aplicar um estilo mais elaborado ao container do livro
    <View style={styles.bookContainer}>
      {/* Usar Textos com Estilos */}
      <Text style={styles.bookId}>ID: {book.id}</Text>
      <Text style={styles.bookTitle}>{book.title}</Text>
      <Text style={styles.bookInfo}>Autor: {book.author}</Text>
      <Text style={styles.bookInfo}>Páginas: {book.pages}</Text>

      <View style={styles.buttonRow}>
        <StyledButton
          title="Ver / Editar" // Texto do botão atualizado
          onPress={() => {
            if (book.id) {
              router.push(`/home/${book.id}/`);
            } else {
              Alert.alert("Erro", "Não é possível ver detalhes sem um ID!");
            }
          }}
          style={[styles.button, styles.viewButton]} // Estilo específico
        />

        <StyledButton
          title="Excluir"
          onPress={() => {
            if (book.id) {
              Alert.alert("Excluir Livro", "Tem certeza?", [
                {
                  text: "Sim",
                  onPress: async () => {
                    onDelete();
                  }, //
                },
                { text: "Não", style: "cancel" },
              ]);
            } else {
              Alert.alert("Erro", "Não é possível excluir sem um ID!");
            }
          }}
          style={[styles.button, styles.deleteButton]} // Estilo específico
        />
      </View>
    </View>
  );
}
