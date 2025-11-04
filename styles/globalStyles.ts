// expo-example/styles/globalStyles.ts
import { StyleSheet } from "react-native";
import { ThemeColors } from "../app/context/AppContext";

const theme = {
  primaryColor: "darkblue", // Azul escuro como primário
  secondaryColor: "#aaa", // Cinza como secundário
  dangerColor: "darkred", // Vermelho escuro para perigo/exclusão
  lightBackgroundColor: "#f0f0f0", // Fundo claro geral
  cardBackgroundColor: "#ffffff", // Fundo de cartões/containers
  textColor: "#333", // Cor de texto principal
  subtleTextColor: "#888", // Cor de texto sutil (IDs, etc.)
  defaultRadius: 6, // Raio de borda ligeiramente maior
  inputHeight: 45,
  buttonHeight: 45,
};

const createGlobalStyles = (themeColors: ThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: "center",
      // justifyContent: "center", // Remover para permitir rolagem e conteúdo no topo
      padding: 24,
      backgroundColor: themeColors.background, // Usar cor de fundo do tema
    },
    title: {
      fontSize: 22, // Maior
      fontWeight: "bold",
      marginVertical: 15, // Mais espaço vertical
      color: themeColors.textTitle, // Usar cor primária
      textAlign: "center", // Centralizar títulos
    },
    input: {
      height: theme.inputHeight,
      borderWidth: 1,
      paddingHorizontal: 15, // Padding horizontal
      borderColor: "#ccc", // Borda mais suave
      borderRadius: theme.defaultRadius,
      width: "100%",
      marginTop: 12,
      backgroundColor: themeColors.background === "#1a1a1a" ? "#2a2a2a" : "#ffffff", // Fundo branco padrão ou escuro
      fontSize: 16,
      color: themeColors.text,
    },
    button: {
      height: theme.buttonHeight,
      paddingHorizontal: 15, // Padding horizontal
      backgroundColor: themeColors.button, // Usar cor primária
      borderRadius: theme.defaultRadius,
      width: "100%",
      justifyContent: "center", // Centralizar texto verticalmente
      alignItems: "center", // Centralizar texto horizontalmente
      marginTop: 10, // Espaçamento padrão acima do botão
    },
    buttonText: {
      color: themeColors.textBtn,
      textAlign: "center",
      fontSize: 16,
      fontWeight: "500", // Peso da fonte
    },
    // Adicionar um estilo para links ou ações secundárias
    linkText: {
      marginTop: 15,
      color: themeColors.primary,
      textDecorationLine: "underline",
      fontSize: 16,
    },
  });

export default createGlobalStyles;
export { theme }; // Exportar o tema se precisar das cores em outros lugares
