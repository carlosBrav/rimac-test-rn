import { UserInfoType } from "@/types/user-info-type";
import React from "react";


type UserInfoContextType = {
  userData: UserInfoType | null
  setUserData: (value: UserInfoType) => void
}

export const UserInfoContext = React.createContext<UserInfoContextType>({
  userData: null,
  setUserData: () => {}
})