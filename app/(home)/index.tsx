import ButtonComponent from "@/components/ui/Button";
import CheckboxComponent from "@/components/ui/Checkbox";
import HeaderComponent from "@/components/ui/Header";
import OnlyInput from "@/components/ui/InputComponent/OnlyInput";
import SelectInputComponent from "@/components/ui/InputComponent/SelectInput";
import LineComponent from "@/components/ui/Line";
import TextComponent from "@/components/ui/Text";
import { SelectType } from "@/types/select-types";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import HomeError from "./error";

const documentTypes: SelectType[] = [
  {
    label: "DNI",
    value: "dni",
  },
  {
    label: "CE",
    value: "ce",
  },
];

export default function HomeComponent() {
  const navigation = useRouter();
  const [celular, setCelular] = useState<string>("");
  const [documentType, setDocumentType] = useState<string>(
    documentTypes[0].value
  );
  const [documentNumber, setDocumentNumber] = useState<string>("");
  const [acceptPolycies, setAcceptPolycies] = useState<boolean>(false);
  const [acceptPolyciesComm, setAcceptPolyciesComm] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false)

  const goPrincipal = () => {
    try{
      navigation.push("/(principal)/step1")
    }catch(error){
      console.error('ERROR ', error);

    }
  }

  if(hasError){
    return <HomeError retry={()=>setHasError(false)}/>
  }

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top", "bottom"]}>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ flex: 1 }}>
        <View
          style={{
            flex: 1,
            paddingLeft: 24,
            paddingBottom: 24,
            paddingRight: 24,
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <View style={styles.header_container}>
            <HeaderComponent
              elementLeft={
                <Image
                  source={require("../../assets/images/logo-rimac.png")}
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
                    source={require("../../assets/images/phone-rimac.png")}
                    alt="logo-rimac"
                    style={{ width: 15, height: 15 }}
                  />
                  <TextComponent bold variant={"subtitle"}>
                    {"(01) 411 6001"}
                  </TextComponent>
                </View>
              }
            />
            <View style={styles.sub_header}>
              <View style={styles.sub_header_content}>
                <View>
                  <LinearGradient
                    colors={["#00F4E2", "#00FF7F"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }} // 👉 esto hace que sea de izquierda a derecha
                    style={{
                      width: 160,
                      padding: 5,
                      borderRadius: 12,
                    }}
                  >
                    <TextComponent variant="text_button" bold>
                      Seguro Salud Flexible
                    </TextComponent>
                  </LinearGradient>
                  <TextComponent bold variant="title">
                    Creado para ti y tu familia
                  </TextComponent>
                </View>
              </View>

              <Image
                source={require("../../assets/images/family-rimac.png")}
                alt="logo-rimac"
                style={{ width: 136, height: 160 }}
              />
            </View>
            <LineComponent />
          </View>
          <View style={styles.body_container}>
            <View style={styles.body}>
              <View
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 12,
                }}
              >
                <View
                  style={{ display: "flex", flexDirection: "column", gap: 12 }}
                >
                  <TextComponent
                    style={{ fontWeight: 600, marginBottom: 24, marginTop: 24 }}
                    variant="description"
                  >
                    Tú eliges cuánto pagar. Ingresa tus datos, cotiza y recibe
                    nuestra asesoría, 100% online.
                  </TextComponent>
                  <SelectInputComponent
                    label="Nro. de documento"
                    maxLength={8}
                    onChangeInput={setDocumentNumber}
                    onSelect={setDocumentType}
                    selectList={documentTypes}
                    valueInput={documentNumber}
                    valueSelect={documentType}
                  />
                  <OnlyInput
                    label="Celular"
                    maxLength={8}
                    onChange={setCelular}
                    value={celular}
                  />
                  <View style={{marginTop: 24}}>
                    <CheckboxComponent
                      checkValue={acceptPolycies}
                      label={"Acepto la Política de Privacidad"}
                      setCheckValue={setAcceptPolycies}
                    />
                    <CheckboxComponent
                      checkValue={acceptPolyciesComm}
                      label={"Acepto la Política Comunicaciones Comerciales"}
                      setCheckValue={setAcceptPolyciesComm}
                    />
                  </View>
                </View>

                <ButtonComponent
                  onPress={goPrincipal}
                  textButton="Cotiza aquí"
                  typeButton="primary"
                  size="large"
                />
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  sub_header_content: {
    flex: 1,
    paddingRight: 10,
  },
  body: {
    width: "100%",
    flex: 1,
  },
  sub_header: {
    width: "100%",
    height: 160,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  header_container: {
    flex: 2,
    display: "flex",
    flexDirection: "column",
  },
  body_container: {
    flex: 4,
  },
});
