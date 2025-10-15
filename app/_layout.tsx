import { LoaderComponent } from "@/components/ui/Loader";
import { InsuranceProvider } from "@/context/insurance-plans/insurance-provider";
import { StepProvider } from "@/context/steps/steps-provider";
import { UserInfoProvider } from "@/context/user-info/user-info-provider";
import { DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import "react-native-reanimated";
import { SafeAreaProvider } from "react-native-safe-area-context";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    "BR-Sonoma-Regular": require("../assets/fonts/BRSonoma-Regular.otf"),
    "BR-Sonoma-Bold": require("../assets/fonts/BRSonoma-Bold.otf"),
  });

  if (!fontsLoaded) {
    return <LoaderComponent title="Cargando..." />;
  }

  return (
    <SafeAreaProvider>
      <ThemeProvider value={DefaultTheme}>
        <UserInfoProvider>
          <StepProvider>
            <InsuranceProvider>
              <Stack initialRouteName="(home)">
                <Stack.Screen name="(home)" options={{ headerShown: false }} />
                <Stack.Screen
                  name="(principal)"
                  options={{ headerShown: false }}
                />
              </Stack>
            </InsuranceProvider>
          </StepProvider>
        </UserInfoProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
