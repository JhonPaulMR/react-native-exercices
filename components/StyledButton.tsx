import {
  Text,
  TouchableHighlight,
  TouchableHighlightProps,
} from "react-native";

import createGlobalStyles from "../styles/globalStyles";
import { useAppContext } from "../app/context/AppContext";

type StyledButtonProps = {
  title: string;
} & TouchableHighlightProps;

export default function StyledButton({ title, ...props }: StyledButtonProps) {
  const { theme } = useAppContext();
  const globalStyles = createGlobalStyles(theme);

  return (
    <TouchableHighlight {...props} style={[globalStyles.button, props.style]}>
      <Text style={globalStyles.buttonText}>{title}</Text>
    </TouchableHighlight>
  );
}
