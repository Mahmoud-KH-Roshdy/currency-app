import { useCurrency } from "../Context/CurrencyContext"
import currencies from "../service/currencies";

function FromCurrency() {
    const { fromcur, setFromCur , t  , lang} = useCurrency();
    return (
        <div className="w-full sm:w-auto sm:flex-1">
            <span className="block text-sm font-medium mb-1">{t("from")}</span>
            <select
                value={fromcur}
                onChange={(e) => (setFromCur(e.target.value))}
                className="w-full bg-[#2D2D2D] border border-[#3E3E3E] rounded-md p-2 text-white focus:outline-none focus:ring-2 focus:ring-[#C38FFF] scrollbar-thin scrollbar-thumb-[#C38FFF] scrollbar-track-[#1E1E1E]"
            >
                {currencies.map((currencie) =>
                        <option value={currencie.code} key={currencie.code}> {currencie.emoji} {lang === "ar" ?  currencie.nameAr : currencie.name}</option>
                )}
            </select>
        </div>
    )
}

export default FromCurrency;
