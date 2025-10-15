import BoxResult from "@/components/ui/BoxInfo/BoxResult";
import TextComponent from "@/components/ui/Text";
import { useInsuranceContext } from "@/context/insurance-plans/insurance-provider";
import { useUserInfoContext } from "@/context/user-info/user-info-provider";
import { Image } from "expo-image";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Step2() {
  const { userData } = useUserInfoContext();
  const { planCost, planName } = useInsuranceContext();
  return (
    <SafeAreaView style={{ flex: 1, paddingTop: 140 }} edges={["top"]}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <View style={styles.content_header}>
            <TextComponent variant="capitalize" bold color="secondary_color">
              Resumen del seguro
            </TextComponent>
          </View>
          <View style={{ marginTop: 40 }}>
            <BoxResult height={308}>
              <View style={styles.container_insurance}>
                <View style={styles.header_insurance}>
                  <TextComponent variant="small" color="secondary_color" bold>
                    PRECIOS CALCULADOS PARA:
                  </TextComponent>
                  <View
                    style={{ display: "flex", flexDirection: "row", gap: 4 }}
                  >
                    <Image
                      source={require("../../assets/images/icon_family.png")}
                      alt="family"
                      style={{ width: 24, height: 24 }}
                    />
                    <TextComponent
                      variant="body"
                      color="secondary_color"
                    >{`${userData?.name} ${userData?.lastName}`}</TextComponent>
                  </View>
                </View>

                <View
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 12,
                  }}
                >
                  <View
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 6,
                    }}
                  >
                    <TextComponent
                      variant="subtitle"
                      bold
                      color="secondary_color"
                    >{`Responsable de pago`}</TextComponent>
                    <TextComponent
                      variant="subtitle"
                      color="secondary_color"
                    >{`DNI: 444888888`}</TextComponent>
                    <TextComponent
                      variant="subtitle"
                      color="secondary_color"
                    >{`Celular: 5130216147`}</TextComponent>
                  </View>
                  <View
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 6,
                    }}
                  >
                    <TextComponent
                      variant="subtitle"
                      bold
                      color="secondary_color"
                    >{`Plan elegido`}</TextComponent>
                    <TextComponent
                      variant="subtitle"
                      color="secondary_color"
                    >{`${planName}`}</TextComponent>
                    <TextComponent
                      variant="subtitle"
                      color="secondary_color"
                    >{`Costo del Plan: $${planCost} al mes`}</TextComponent>
                  </View>
                </View>
              </View>
            </BoxResult>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingTop: 24,
    paddingLeft: 24,
    paddingRight: 24,
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  content_header: {
    width: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  container_insurance: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    gap: 4,
    paddingHorizontal: 32,
    paddingVertical: 24,
  },
  header_insurance: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#D7DBF5",
    marginBottom: 16,
  },
});
