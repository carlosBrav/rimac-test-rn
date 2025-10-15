import { BenefitItem } from "@/constants/structures";
import { Entypo } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import ButtonComponent from "../Button";
import TextComponent from "../Text";

interface BoxCarouselProps {
  title: string;
  icon?: React.ReactNode;
  cost: number;
  listDescriptions: BenefitItem[];
  isRecommend: boolean;
  action?: () => void;
}

export default function BoxCarousel({
  title = "",
  icon = null,
  cost = 0,
  listDescriptions = [],
  isRecommend = false,
  action,
}: BoxCarouselProps) {
  return (
    <View style={styles.box_container}>
      <View
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <View
          style={{
            display: "flex",
            flexDirection: "column",
            borderBottomColor: "#D7DBF5",
            borderBottomWidth: 1,
            paddingBottom: 24,
            marginBottom: 24,
          }}
        >
          {isRecommend && (
            <View
              style={{
                maxWidth: 130,
                height: 20,
                backgroundColor: "#7DF0BA",
                borderRadius: 6,
                paddingLeft: 8,
                paddingRight: 8,
                paddingTop: 2,
                paddingBottom: 2,
                marginBottom: 8,
              }}
            >
              <TextComponent variant="text_button" bold color="secondary_color">
                Plan recomendado
              </TextComponent>
            </View>
          )}
          <View
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "flex-start",
              paddingBottom: 10,
            }}
          >
            <View style={{ flex: 3 }}>
              <TextComponent variant="caption" bold color="secondary_color">
                {title}
              </TextComponent>
            </View>
            <View style={{ flex: 1 }}>{icon && icon}</View>
          </View>
          <View style={{ display: "flex", flexDirection: "column" }}>
            <TextComponent color="terciary_color" variant="text_button">
              {"COSTO DEL PLAN"}
            </TextComponent>
            <TextComponent
              color="secondary_color"
              variant="body"
              bold
            >{`$${cost} al mes`}</TextComponent>
          </View>
        </View>
        <View style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {listDescriptions.map((description, indexdesc) => (
            <View
              key={`description-${indexdesc}`}
              style={{ display: "flex", flexDirection: "row" }}
            >
              <Entypo name="dot-single" size={24} color="black" />
              <TextComponent variant="subtitle" color="secondary_color">
                {description.item.map((it, indexit) =>
                  it.typeFont === "regular" ? (
                    it.text
                  ) : (
                    <TextComponent
                      key={`text-item-${indexit}`}
                      variant="subtitle"
                      color="secondary_color"
                      bold
                    >
                      {it.text}
                    </TextComponent>
                  )
                )}
              </TextComponent>
            </View>
          ))}
        </View>
      </View>
      <ButtonComponent
        onPress={action ? action : () => {}}
        textButton="Seleccionar Plan"
        typeButton="secondary"
        size="large"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box_container: {
    width: 288,
    minHeight: 600,
    borderRadius: 24,
    paddingHorizontal: 32,
    paddingVertical: 40,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    backgroundColor: "#FFF",
  },
});
