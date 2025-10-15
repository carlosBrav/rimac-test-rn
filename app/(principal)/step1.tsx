import BoxInfo from "@/components/ui/BoxInfo";
import BoxCarousel from "@/components/ui/BoxInfo/BoxCarousel";
import TextComponent from "@/components/ui/Text";
import { structure } from "@/constants/structures";
import useStep1 from "@/hooks/use-step1";
import { Image } from "expo-image";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import Carousel, { Pagination } from "react-native-reanimated-carousel";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Step1() {
  const {
    inssuranceFor,
    ref,
    progress,
    userData,
    finalStructure,
    onPressPagination,
    setInssuranceFor,
  } = useStep1();
  return (
    <SafeAreaView style={{ flex: 1, paddingTop: 140 }} edges={["top"]}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <TextComponent color="secondary_color" variant="bigcaption" bold>{`${
            userData ? userData.name : ""
          } ¿Para quién deseas cotizar?`}</TextComponent>
          <TextComponent variant="subtitle" color="secondary_color">
            Selecciona la opción que se ajuste más a tus necesidades.
          </TextComponent>
          <BoxInfo
            checked={inssuranceFor === "0"}
            description="Cotiza tu seguro de salud y agrega familiares si así lo deseas."
            onChecked={() => setInssuranceFor("0")}
            title="Para mí"
            icon={
              <Image
                source={require("../../assets/images/user_shield.png")}
                alt="shield"
                style={{ width: 32, height: 32 }}
              />
            }
          />
          <BoxInfo
            checked={inssuranceFor === "1"}
            description="Realiza una cotización para uno de tus familiares o cualquier persona."
            onChecked={() => setInssuranceFor("1")}
            title="Para alguien más"
            icon={
              <Image
                source={require("../../assets/images/user_insurance.png")}
                alt="insurance"
                style={{ width: 32, height: 32 }}
              />
            }
          />
          {finalStructure && finalStructure.length > 0 && (
            <>
              <View style={styles.container_carousel}>
                <Carousel
                  ref={ref}
                  width={300}
                  height={600}
                  data={finalStructure}
                  onProgressChange={progress}
                  renderItem={({ index }) => (
                    <BoxCarousel
                      isRecommend={finalStructure[index].isRecommended}
                      cost={finalStructure[index].mounthCost}
                      title={finalStructure[index].title}
                      icon={finalStructure[index].icon}
                      listDescriptions={finalStructure[index].benefits}
                      action={finalStructure[index].action}
                    />
                  )}
                />
              </View>

              <Pagination.Basic
                progress={progress}
                data={structure}
                dotStyle={{
                  backgroundColor: "rgba(0,0,0,0.2)",
                  borderRadius: 50,
                }}
                containerStyle={{ gap: 5, marginTop: 10 }}
                onPress={onPressPagination}
              />
            </>
          )}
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
  container_carousel: {
    width: "100%",
    height: "auto",
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 30,
  },
});
