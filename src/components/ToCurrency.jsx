import { useCurrency } from "../Context/CurrencyContext";
import currencies from "../service/currencies";

function ToCurrency() {
        const {toCur,setToCur,t,lang} = useCurrency();
    return (
        <div className="w-full sm:w-auto sm:flex-1">
            <span className="block text-sm font-medium mb-1">{t("to")}</span>
            <select
                value={toCur}
                onChange={(e) => (setToCur(e.target.value))}
                className="w-full bg-[#2D2D2D] border border-[#3E3E3E] rounded-md p-2 text-white focus:outline-none focus:ring-2 focus:ring-[#C38FFF]"
            >
                    {currencies.map((currencie) =>
                        <option value={currencie.code} key={currencie.code}> {currencie.emoji} {lang === "ar" ?  currencie.nameAr : currencie.name}</option>
                )}
            </select>
        </div>
    )
}

export default ToCurrency ;
