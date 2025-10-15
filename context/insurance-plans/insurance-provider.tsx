import { useContext, useState } from "react";
import { InsuranceContext } from "./insurance-context";

type Props = {
  children?: React.ReactNode;
};
export const InsuranceProvider = ({ children }: Props) => {
  const [planName, setPlanName] = useState<string>("");
  const [planCost, setPlanCost] = useState<number>(0);
  return (
    <InsuranceContext.Provider
      value={{
        planName,
        setPlanName,
        planCost,
        setPlanCost,
      }}
    >
      {children}
    </InsuranceContext.Provider>
  );
};

export const useInsuranceContext = () => useContext(InsuranceContext);
