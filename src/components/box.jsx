import { useEffect } from "react"
import { useQuery } from "@tanstack/react-query";
import fetchData from "../service/fetchCurreny";
import toast from "react-hot-toast";
import Result from "./Result"
import Footer from "./Footer"
import BoxHeader from "./BoxHeader";
import { useCurrency } from "../Context/CurrencyContext";
import FromCurrency from "./FromCurrency";
import ToCurrency from "./ToCurrency";
function Box() {
    const { amount, fromcur,  toCur, show, setShow } = useCurrency()
    const { data, isLoading, error, refetch } = useQuery({
        queryKey: ['currency'],
        queryFn: () => (fetchData(fromcur, toCur, amount)),
        enabled: false,
    },
    )
    useEffect(() => {
        if (error) {
            toast.error(error.message);
        } else if (data) {
            toast.success("Converted Successfully!");
        }
    }, [data, error]);
    useEffect(() => {
        if (show) {
            refetch();
        }
    }, [fromcur, toCur, refetch, show]);
    return (
            <main className="text-[#DFDFDF] flex items-center justify-center  bg-[#121212] p-4 flex-grow">
                <div className="box shadow-lg shadow-neutral-800 w-full max-w-xs md:max-w-md bg-[#1E1E1E] p-6 rounded-xl">
                    <BoxHeader />
                    <section className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                        <FromCurrency />
                        <ToCurrency />
                    </section>
                    <div className="flex place-content-center">
                        <button className=" bg-[#FF4D4D] text-white py-3 px-6 rounded-md transition-colors duration-200 w-[100%] sm:w-auto cursor-pointer flex place-content-center" onClick={() => (refetch(), setShow(true))}>Convert</button>
                    </div>
                    {error ? "" : show ? <Result data={data} isLoading={isLoading} error={error} /> : null}
                </div>
            </main>
    )
}
export default Box