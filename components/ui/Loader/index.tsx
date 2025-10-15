import { Image } from "expo-image";
import React from "react";
import { Text, View } from "react-native";

type Props = {
  title: string;
};

export const LoaderComponent = ({ title = "" }: Props) => {
  return (
    <View
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <View
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        <Image
          source={require("../../../assets/gifs/loadinganimado.gif")}
          contentFit="contain"
          style={{
            width: 200,
            height: 200,
          }}
        />
        <Text
          style={{
            fontSize: 16,
            fontWeight: "700",
            textAlign: "center",
            color: "#0073BD",
            width: "100%",
          }}
        >
          {title}
        </Text>
      </View>
    </View>
  );
};
