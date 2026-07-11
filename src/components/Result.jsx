import { useCurrency } from "../Context/CurrencyContext";
import Loading from "./Loading";
import ErrorDisplay from "./ErrorDisplay";
import easyToReadNumber from "../service/easyToReadNumber"
function Result({ data, isLoading }) {
    const { amount, fromcur, toCur } = useCurrency()
    const convert = amount * data;
    if (amount <= 0 || isNaN(amount)) {
        return <ErrorDisplay error="Please enter a value above 0" />;
    }
    if (isLoading) {
        return <Loading />
    }
    return (
        <p className="bg-[#C38FFF] hover:bg-[#B57EFF] text-black font-medium py-3 px-6 rounded-md transition-colors duration-200 w-full sm:w-auto cursor-pointer flex place-content-center mt-4 ">  {easyToReadNumber(amount)} {fromcur} =  {easyToReadNumber(convert.toFixed(1))} {toCur} </p>
    )
}

export default Result;