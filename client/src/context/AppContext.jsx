import { createContext, useEffect, useState } from "react";
import { AppConstants } from "../util/constant";
import axios from "axios";
import { toast } from "react-toastify";

export const AppContext = createContext();

export const AppProvider = (props) => {

    axios.defaults.withCredentials = true;  

    const backendUrl = AppConstants.BACKEND_URL
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userData, setUserData] = useState(false);

      const getUserData = async () => {
        try { 
          const response = await axios.get(backendUrl + "/profile", { withCredentials: true });              
          if (response.status === 200) {                          
            setUserData(response.data)
          }
        } catch (error) {
          if (error.response?.status === 401) {           
            setIsLoggedIn(false);
            setUserData(null);
          } else {
            console.error(error);
          }
        }
     };

      

    const getAuthState = async () => {
        try { 
            const response = await axios.get(backendUrl+"/is-authenticated",{ withCredentials: true });
            if(response.status===200){                          
                setIsLoggedIn(true)
                await getUserData();
            }else{
             setIsLoggedIn(false);
            }
        }catch (error) {
            console.error(error)
          }     
    }  

    useEffect(() => {
        getAuthState();},[])

  const contextValue = {
    // Add any global state or functions you want to share across components here
    backendUrl,
    isLoggedIn,setIsLoggedIn,
    userData,setUserData,
    getUserData
  };

  return (
    <AppContext.Provider value={contextValue}>
      {props.children}
    </AppContext.Provider>
  );
}
