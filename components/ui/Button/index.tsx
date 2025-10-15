import { Pressable, StyleSheet, Text } from "react-native";

interface Props {
  typeButton:
    | "primary"
    | "secondary"
    | "tertiary"
    | "error"
    | "secondary-error";
  textButton: string;
  disabled?: boolean;
  size?: "large" | "small" | "tiny-small";
  onPress: () => void;
}

export default function ButtonComponent({
  typeButton = "primary",
  textButton = "Continuar",
  size = "large",
  disabled = false,
  onPress,
}: Props) {
  return (
    <Pressable
      disabled={disabled}
      style={[
        styles.button,
        size === "large" ? styles.button_size_large : undefined,
        size === "small" ? styles.button_size_small : undefined,
        size === "tiny-small" ? styles.button_size_tiny_small : undefined,
        typeButton === "primary" ? styles.primary : undefined,
        typeButton === "secondary" ? styles.secondary : undefined,
        typeButton === "tertiary" ? styles.tertiary : undefined,
        typeButton === "error" ? styles.error : undefined,
        typeButton === "secondary-error" ? styles.secondary_error : undefined,
        disabled ? styles.disabled_button : {},
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.text_button,
          typeButton === "primary" ? styles.primary_text : undefined,
          typeButton === "secondary" ? styles.secondary_text : undefined,
          typeButton === "tertiary" ? styles.tertiary_text : undefined,
          typeButton === "error" ? styles.error_text : undefined,
          typeButton === "secondary-error" ? styles.secondary_error_text : undefined,
        ]}
      >
        {textButton}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 40,
    height: 60,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#00000040",
    shadowOpacity: 0.4,
    shadowOffset: { width: 2, height: 2 },
    elevation: 4,
  },
  button_size_large: {
    width: "100%",
  },
  button_size_small: {
    width: 100,
  },
  button_size_tiny_small: {
    width: 100,
    height: 30,
  },
  primary: {
    backgroundColor: "#03050F",
  },
  secondary: {
    height: 48,
    backgroundColor: "#FF1C44",
    borderWidth: 1,
    color: "#FFF",
    borderColor: "#FF1C44",
  },
  tertiary: {
    backgroundColor: "#137ABD",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  error: {
    backgroundColor: "#BE0000",
  },
  secondary_error: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#BE0000",
  },
  text_button: {
    fontSize: 18,
    fontWeight: "700",
    lineHeight: 24,
    color: "#FFF",
    textAlign: "center",
    width: "100%",
  },
  primary_text: {
    color: "#FFFFFF",
  },
  secondary_text: {
    color: "#FFFFFF",
  },
  tertiary_text: {
    color: "#FFFFFF",
  },
  error_text: {
    color: "#FFFFFF",
  },
  secondary_error_text: {
    color: "#BE0000"
  },
  disabled_button: {
    opacity: 0.5,
  },
});