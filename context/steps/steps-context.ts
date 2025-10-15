import React from "react";


type StepContextType = {
  step: number
  setStep: (value: number) => void
}

export const StepContext = React.createContext<StepContextType>({
  step: 0,
  setStep: () => {}
})