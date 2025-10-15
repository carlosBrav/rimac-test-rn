import Checkbox from "expo-checkbox";
import React from "react";
import { Pressable, View } from "react-native";
import TextComponent from "../Text";

interface CheckboxProps {
  checkValue: boolean;
  setCheckValue: (value: boolean) => void;
  label: string;
}

export default function CheckboxComponent({
  checkValue = false,
  setCheckValue,
  label = "",
}: CheckboxProps) {
  return (
    <View
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        marginTop: 10
      }}
    >
      <Checkbox
        style={{
          width: 18,
          height: 18,
          marginRight: 5,
          borderRadius: 4,
          borderColor: "#0A051E"
        }}
        color={"#0A051E"}
        value={checkValue}
        onValueChange={setCheckValue}
      />
      <Pressable onPress={() => setCheckValue(!checkValue)}>
        <TextComponent variant="subtitle" color={"black_color"}>
          {label}
        </TextComponent>
      </Pressable>
    </View>
  );
}
