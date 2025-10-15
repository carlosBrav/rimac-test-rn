import { UserInfoType } from "@/types/user-info-type";
import { useContext, useState } from "react";
import { UserInfoContext } from "./user-info-context";


type Props = {
  children?: React.ReactNode;
};
export const UserInfoProvider = ({ children }: Props) => {
  const [userData, setUserData] = useState<UserInfoType | null>(null)
  return (
    <UserInfoContext.Provider
      value={{
        userData,
        setUserData
      }}
    >
      {children}
    </UserInfoContext.Provider>
  );
}


export const useUserInfoContext = () => useContext(UserInfoContext);