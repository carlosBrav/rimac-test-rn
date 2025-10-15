import { StyleSheet, View } from "react-native";
import ButtonComponent from "../Button";
import TextComponent from "../Text";

interface ErrorComponentProps {
  message: string;
  retry: () => void;
  goHome?: () => void;
  title: string;
}

export default function ErrorComponent({
  retry,
  goHome,
  title,
  message,
}: ErrorComponentProps) {

  return (
    <View style={styles.container}>
      <TextComponent variant="body" color="secondary_color">
        {title}
      </TextComponent>
      <TextComponent variant="subtitle" color="secondary_color">
        {message}
      </TextComponent>

      <View style={styles.buttonGroup}>
        <ButtonComponent
          typeButton="primary"
          textButton="Reintentar"
          size="large"
          onPress={retry}
        />
        {goHome && (
          <ButtonComponent
            typeButton="secondary"
            textButton="Volver al inicio"
            size="large"
            onPress={goHome}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: "#fff",
  },
  buttonGroup: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
});
