import { createContext, useContext, useState } from "react"
import translations from "../service/translations";




const currenyContext = createContext();
function CurrencyProvider({ children }) {
    const [amount, setAmount] = useState(1);
    let [fromcur, setFromCur] = useState("USD");
    let [toCur, setToCur] = useState("EGP");
    const [show, setShow] = useState(false);
    const [convert, setConvert] = useState(0);
    const [lang,setLang] = useState("ar");
    const t = (key) => translations[lang][key];
    return (
        <currenyContext.Provider
            value={{ amount, setAmount, fromcur, setFromCur, toCur, setToCur, show, setShow, convert ,setConvert,lang,setLang,t }}
        >
            {children}
        </currenyContext.Provider>
    )
}
export function useCurrency(){
    return useContext(currenyContext)
}
export default CurrencyProvider; 
