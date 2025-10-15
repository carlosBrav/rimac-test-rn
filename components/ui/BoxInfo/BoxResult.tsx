import React from "react";
import { StyleSheet, View } from "react-native";

interface BoxResultType {
  children?: React.ReactNode;
  height?: number;
}

export default function BoxResult({ children, height }: BoxResultType) {
  return (
    <View
      style={
        height
          ? { ...styles.box_container, height: height }
          : { ...styles.box_container }
      }
    >
      {children && children}
    </View>
  );
}

const styles = StyleSheet.create({
  box_container: {
    width: "100%",
    height: 160,
    borderRadius: 24,
    backgroundColor: "#fff",
    // Sombras para iOS
    shadowColor: "#AEACF3",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.35,
    shadowRadius: 32,
    // Sombras para Android
    elevation: 8,
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
});
