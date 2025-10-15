import { Image } from "expo-image";
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import TextComponent from "../Text";

interface BoxInfoProps {
  checked: boolean;
  onChecked: () => void;
  icon?: React.ReactNode;
  description: string;
  title: string;
}

export default function BoxInfo({
  checked = false,
  onChecked,
  icon = null,
  description = "",
  title = "",
}: BoxInfoProps) {
  return (
    <View
      style={
        checked
          ? { ...styles.box_container, ...styles.box_selected }
          : { ...styles.box_container }
      }
    >
      <Pressable onPress={onChecked}>
        <View style={styles.content_header}>
          {checked ? (
            <Image
              alt="check"
              style={{ width: 24, height: 24, borderRadius: 100 }}
              source={require("../../../assets/images/radio_check.png")}
            />
          ) : (
            <View style={styles.box_check}></View>
          )}
        </View>
        <View style={styles.body}>
          <View style={{width: '100%', display: 'flex', flexDirection: 'row', gap: 12, alignItems: 'center'}}>
            {icon && icon}
            <TextComponent variant="body" bold color="secondary_color">
              {title}
            </TextComponent>
          </View>
          <TextComponent variant="text_button" color="secondary_color">
            {description}
          </TextComponent>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  box_container: {
    width: "100%",
    height: 160,
    borderRadius: 24,
    backgroundColor: "#fff",
    marginTop: 24,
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
  box_selected: {
    borderWidth: 3,
    borderColor: "#141938",
  },
  body: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  body_header: {
    display: "flex",
    flexDirection: "row",
    gap: 8,
  },
  box_check: {
    width: 24,
    height: 24,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: "#A9AFD9",
  },
  content_header: {
    width: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-end",
    height: 25,
  },
});

//box-shadow: 0px 1px 32px 0px #AEACF359;
