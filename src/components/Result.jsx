import { useCurrency } from "../Context/CurrencyContext";
import Loading from "./Loading";
import ErrorDisplay from "./ErrorDisplay";
import easyToReadNumber from "../service/easyToReadNumber"
import Copy from "./Copy";
import currencies from "../service/currencies";
function Result({ data, isLoading }) {
    const { amount, fromcur, toCur , lang , t } = useCurrency(); 
        const getCurrenyTranslate = (code) => {
        const currency = currencies.find((c) => c.code === code) 
        return lang === "ar" ? currency?.nameAr : currency?.name;
    }
    const convert = amount * data;
    const result = `${easyToReadNumber(amount)} ${getCurrenyTranslate(fromcur)} = ${easyToReadNumber(convert.toFixed(1))} ${getCurrenyTranslate(toCur)}`;
    if (amount <= 0 || isNaN(amount)) {
        return <ErrorDisplay error={t("errorAboveZero")} />;
    }
    if (isLoading) {
        return <Loading />
    }
    return (
        <div>
        <p  className="bg-[#4C0519]  text-white font-medium py-3 px-6 rounded-md transition-colors duration-200 w-full sm:w-auto flex place-content-center mt-4 relative "> 
                {result}
                <Copy result={result}/>
        </p>
                </div>
    )
}

export default Result;