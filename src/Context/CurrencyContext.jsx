import { createContext, useContext, useState } from "react"




const currenyContext = createContext();
function CurrencyProvider({ children }) {
    const [amount, setAmount] = useState(1);
    let [fromcur, setFromCur] = useState("USD");
    let [toCur, setToCur] = useState("EGP");
    const [show, setShow] = useState(false);
    const [convert, setConvert] = useState(0);
    return (
        <currenyContext.Provider
            value={{ amount, setAmount, fromcur, setFromCur, toCur, setToCur, show, setShow, convert ,setConvert }}
        >
            {children}
        </currenyContext.Provider>
    )
}
export function useCurrency(){
    return useContext(currenyContext)
}
export default CurrencyProvider; 
