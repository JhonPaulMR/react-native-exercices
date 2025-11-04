// expo-example/app/home/index.tsx
import { Stack, useRouter } from "expo-router"; // Adicionar useRouter
import { Alert, FlatList, Text, View } from "react-native"; // Remover faker

import Loading from "../../components/Loading"; //
import StyledButton from "../../components/StyledButton"; //
import ViewBook from "../../components/ViewBook"; //
import useCollection from "../../firebase/hooks/useCollection"; //
import createGlobalStyles from "../../styles/globalStyles"; //
import Book from "../../types/Book"; //
import { useAppContext } from "../context/AppContext";

export default function Home() {
  const { data, remove, refreshData, loading } = useCollection<Book>("books"); //
  const router = useRouter(); // Inicializar router
  const { theme } = useAppContext();
  const globalStyles = createGlobalStyles(theme);

  return (
    <View style={globalStyles.container}>
      <Stack.Screen
        options={{
          title: "Biblioteca", // Título mais descritivo
        }}
      />

      <Text style={globalStyles.title}>Meus Livros</Text>

      {/* Botão para navegar para a tela de novo livro */}
      <StyledButton
        title="Adicionar Novo Livro"
        onPress={() => router.push("/home/new")} // Navega para a nova tela
        style={{ marginBottom: 20, width: "80%", alignSelf: "center" }} // Estilo adicionado
      />

      {loading ? (
        <Loading /> //
      ) : (
        <FlatList
          data={data} //
          renderItem={({ item }) => (
            <ViewBook
              book={item} //
              onDelete={async () => {
                try {
                  await remove(item.id!); //
                  await refreshData(); //
                  Alert.alert("Sucesso", "Livro excluído.");
                } catch (error: any) {
                  Alert.alert("Erro ao excluir", error.toString());
                }
              }}
            />
          )}
          style={{ width: "100%" }}
          ListEmptyComponent={
            <Text style={{ textAlign: "center", marginTop: 20, color: theme.text }}>
              Nenhum livro cadastrado ainda.
            </Text>
          } // Mensagem para lista vazia
          keyExtractor={(item) => item.id || Math.random().toString()} // Garante keys únicas
        />
      )}
    </View>
  );
}
