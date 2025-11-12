const backendUrl = import.meta.env.VITE_BACKEND_URL;
import { createContext } from "react";
import { useState } from "react";

export const shopContext =  createContext();

const ShopContextProvider =(props) =>{

  const currency = "Rs";
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [adminLogin ,setadminLogin]=useState(false);
  const [userLogin,setuserLogin] =useState(false);
  const [userRegister,setUserRegister] =useState(false)

  
  const value ={
    backendUrl,
    currency,
    adminLogin ,
    setadminLogin,
    userLogin,
    setuserLogin,
    userRegister,
    setUserRegister
  }
  return(
    <shopContext.Provider value={value}>{props.children}</shopContext.Provider>
  )
}
export default ShopContextProvider;