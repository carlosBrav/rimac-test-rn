import { useContext, useState } from "react";
import { StepContext } from "./steps-context";


type Props = {
  children?: React.ReactNode;
};
export const StepProvider = ({ children }: Props) => {
  const [step, setStep] = useState<number>(1)
  return (
    <StepContext.Provider
      value={{
        step,
        setStep
      }}
    >
      {children}
    </StepContext.Provider>
  );
}

export const useStepContext = () => useContext(StepContext);