import { createContext,useState } from "react";

export const SubContex = createContext();

export default function Sub({ children }) {
    const [name, setName] = useState("")
    return (
        <SubContex.Provider value={{name,setName}}>
            {children}
        </SubContex.Provider>
    )
}