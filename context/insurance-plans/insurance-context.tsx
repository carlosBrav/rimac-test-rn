import React from "react";


type InsuranceContextType = {
  planName: string
  setPlanName: (value: string) => void
  planCost: number
  setPlanCost: (value: number) => void
}

export const InsuranceContext = React.createContext<InsuranceContextType>({
  planName: "",
  setPlanName: () => {},
  planCost: 0,
  setPlanCost: () => {}
})