import { useCurrency } from "../Context/CurrencyContext"
import currencies from "../service/currencies";

function FromCurrency() {
    const { fromcur, setFromCur } = useCurrency();
    return (
        <div className="w-full sm:w-auto sm:flex-1">
            <span className="block text-sm font-medium mb-1">From</span>
            <select
                value={fromcur}
                onChange={(e) => (setFromCur(e.target.value))}
                className="w-full bg-[#2D2D2D] border border-[#3E3E3E] rounded-md p-2 text-white focus:outline-none focus:ring-2 focus:ring-[#C38FFF] scrollbar-thin scrollbar-thumb-[#C38FFF] scrollbar-track-[#1E1E1E]"
            >
                {currencies.map((currencie) =>
                        <option  key={currencie.code} value={currencie.code}> {currencie.emoji} {currencie.code}</option>
                )}
            </select>
        </div>
    )
}

export default FromCurrency;


//   <option value="EGP">EGP</option>
//     <option value="SAR">SAR</option>
//     <option value="USD">USD</option>
//     <option value="EUR">EUR</option>