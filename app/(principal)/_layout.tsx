import GlobalHeader from "@/components/ui/GlobalHeader";
import { useInsuranceContext } from "@/context/insurance-plans/insurance-provider";
import { useStepContext } from "@/context/steps/steps-provider";
import { Stack, useRouter } from "expo-router";
import React from "react";

export default function LayoutPrincipal() {
  const { step, setStep } = useStepContext();

  const { setPlanCost, setPlanName } = useInsuranceContext();

  const navigation = useRouter();

  const backStep = () => {
    if (step === 1) {
      navigation.push("/(home)");
      setStep(step - 1);
    } else {
      setPlanCost(0);
      setPlanName("");
      setStep(step - 1);
      navigation.push("/(principal)/step1")
    }
  };
  return (
    <Stack
      initialRouteName="step1"
      screenOptions={{
        headerBackVisible: false,
        header: (props) => (
          <GlobalHeader step={step} onBack={backStep} {...props} />
        ),
      }}
    >
      <Stack.Screen name="step1" />
      <Stack.Screen name="step2" />
    </Stack>
  );
}
