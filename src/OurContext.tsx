import { createContext, useContext, useState, type ReactNode } from "react";

type OurContextType={
    username:string,
    category:string,
    setCategory:React.Dispatch<React.SetStateAction<string>>
}

type OurContextProviderProps={
    children:ReactNode
}
 const OurContext= createContext<OurContextType|null>(null)
export function useOurContext(){
    const value= useContext(OurContext)
    if (value==null) {
        throw Error("Cannot be used outside of the provider ")
    }
    return value
}

export function OurContextProvider({children}:OurContextProviderProps){
    const [username,setUsername]=useState("Dindu")
    const [category,setCategory]=useState("Category")
    
    return <OurContext.Provider value={{username,category,setCategory}}>
        {children}

    </OurContext.Provider>
}