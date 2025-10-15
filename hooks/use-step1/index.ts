import ApiService from "@/api/axios-manager";
import { structure, StructureType } from "@/constants/structures";
import { useInsuranceContext } from "@/context/insurance-plans/insurance-provider";
import { useStepContext } from "@/context/steps/steps-provider";
import { useUserInfoContext } from "@/context/user-info/user-info-provider";
import { UserInfoType } from "@/types/user-info-type";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { useSharedValue } from "react-native-reanimated";
import { ICarouselInstance } from "react-native-reanimated-carousel";


export default function useStep1() {
  const navigation = useRouter()
  const {
    step,
    setStep
  } = useStepContext()
  const {
    setUserData,
    userData
  } = useUserInfoContext();
  const {
    setPlanCost,
    setPlanName
  } = useInsuranceContext();
  const [finalStructure, setFinalStructure] = useState<StructureType[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [inssuranceFor, setInssuranceFor] = useState<string>("");
  const ref = React.useRef<ICarouselInstance>(null);
  const progress = useSharedValue<number>(0);

  const onPressPagination = (index: number) => {
    ref.current?.scrollTo({
      count: index - progress.value,
      animated: true,
    });
  };

  useEffect(() => {
    setStep(1)
  }, [])

  const goToStep2 = (index: number) => {
    setStep(step + 1);
    setPlanCost(structure[index].mounthCost);
    setPlanName(structure[index].title)
    navigation.push("/(principal)/step2");
  }
  
  useEffect(() => {
    setFinalStructure(structure.map((val: StructureType, index: number) => 
    ({...val, action: () => goToStep2(index)})))
  }, [])
  
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true)
      try {
        const data = await ApiService.get('user.json');
        setUserData(data as UserInfoType);
        setIsLoading(false)
      } catch (error) {
        setIsLoading(false)
        console.log('Error al obtener usuarios', error);
      }
    };

    fetchData();
  }, [])

  return {
    inssuranceFor,
    ref,
    progress,
    userData,
    isLoading,
    finalStructure,
    goToStep2,
    onPressPagination,
    setInssuranceFor,
  }
}