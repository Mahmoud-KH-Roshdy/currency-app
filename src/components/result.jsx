import { useCurrency } from "../Context/CurrencyContext";
import Loading from "./loading";
import ErrorDisplay from "./ErrorDisplay";
function Result({ data, isLoading }) {
    const { amount, fromcur, toCur } = useCurrency()
    if (amount <= 0 || isNaN(amount)) {
        return <ErrorDisplay error="Please enter a value above 0" />;
    }
    if (isLoading) {
        return <Loading/>
    }
    // setConvert(() => amount * data);
    const convert = amount * data
    return (
          <p className="bg-[#C38FFF] hover:bg-[#B57EFF] text-black font-medium py-3 px-6 rounded-md transition-colors duration-200 w-full sm:w-auto cursor-pointer flex place-content-center mt-4 ">  {amount} {fromcur} =  {convert.toFixed(2)} {toCur} </p>
    )
}

export default Result