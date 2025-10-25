import { createContext, useContext, useState } from "react";

const giftcontext = createContext()

const giftproviter = ({children}) => {

    const [suprise, setsuprise] = useState("APPLE")
    
    return(
        <giftcontext.Provider value={{suprise, setsuprise}}>
            {children}
        </giftcontext.Provider>
    )
}

export default giftproviter
export const useData = () => useContext(giftcontext)

