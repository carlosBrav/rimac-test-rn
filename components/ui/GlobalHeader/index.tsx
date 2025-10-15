import { Image } from "expo-image";
import React from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ButtonCircle from "../Button/ButtonCircle";
import HeaderComponent from "../Header";
import TextComponent from "../Text";

interface GlobalHeaderProps {
  onBack: () => void;
  step: number;
}

export default function GlobalHeader({ onBack, step }: GlobalHeaderProps) {
  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
      <View style={styles.container_global_header}>
        <HeaderComponent
          elementLeft={
            <Image
              source={require("../../../assets/images/logo-rimac.png")}
              alt="logo-rimac"
              style={{ width: 60, height: 30 }}
            />
          }
          elementRight={
            <View
              style={{
                display: "flex",
                alignItems: "center",
                flexDirection: "row",
                gap: 4,
              }}
            >
              <Image
                source={require("../../../assets/images/phone-rimac.png")}
                alt="logo-rimac"
                style={{ width: 15, height: 15 }}
              />
              <TextComponent bold variant={"subtitle"}>
                {"(01) 411 6001"}
              </TextComponent>
            </View>
          }
        />
        <View style={styles.content_global_header}>
          <View style={styles.content_left}>
            <ButtonCircle onPress={onBack} />
            <TextComponent
              color="secondary_color"
              variant="small"
            >{`PASO ${step} DE 2`}</TextComponent>
          </View>

          <View style={styles.border_main}>
            <View
              style={
                step == 1
                  ? { ...styles.border_progress, ...styles.border_progress_1 }
                  : step == 2
                  ? { ...styles.border_progress, ...styles.border_progress_2 }
                  : { ...styles.border_progress }
              }
            ></View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container_global_header: {
    paddingLeft: 24,
    paddingRight: 24,
    height: 140,
    width: "100%",
    display: "flex",
    flexDirection: "column",
    borderBottomColor: "#D7DBF5",
    borderBottomWidth: 1,
    gap: 8,
  },
  content_global_header: {
    width: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  content_left: {
    flex: 1,
    display: "flex",
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
  border_main: {
    flex: 2,
    height: 7,
    borderRadius: 20,
    backgroundColor: '#D7DBF5',
    position: "relative",
  },
  border_progress: {
    height: 7,
    borderRadius: 20,
    backgroundColor: '#4F4FFF',
    position: "absolute",
    left: 0,
    top: 0
  },
  border_progress_1: {
    width: "50%",

  },
  border_progress_2: {
    width: "100%",
  },
});
