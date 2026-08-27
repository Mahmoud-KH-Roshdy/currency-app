import { useEffect } from "react"
import { useQuery } from "@tanstack/react-query";
import fetchData from "../service/fetchCurreny";
import toast from "react-hot-toast";
import Result from "./Result";
import BoxHeader from "./BoxHeader";
import { useCurrency } from "../Context/CurrencyContext";
import FromCurrency from "./FromCurrency";
import ToCurrency from "./ToCurrency";
import SwapButton from "./SwapButton";
function Box() {
    const { amount, fromcur,  toCur, show, setShow , t } = useCurrency();
    const { data, isLoading, error, refetch } = useQuery({
        queryKey: ['currency'],
        queryFn: () => (fetchData(fromcur, toCur, amount)),
        enabled: false,
    },
    )
    useEffect(() => {
        if (error) {
            console.error(error.cause);
            toast.error(error.message);
        } else if (data) {
            toast.success(t("sucessConvert"));
        }
    }, [data, error]);
    useEffect(() => {
        if (show) {
            refetch();
        }
    }, [fromcur, toCur, refetch, show]);
    return (
            <main className="text-[#DFDFDF] flex items-center justify-center  bg-[#121212] p-4 grow">
                <div className="box shadow-lg shadow-neutral-800 w-full max-w-xs md:max-w-md bg-[#1E1E1E] p-6 rounded-xl">
                    <BoxHeader />
                    <section className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                        <div className="flex justify-center gap-2 items-center flex-col sm:flex-row ">
                                <FromCurrency  />
                        <SwapButton/>
                        <ToCurrency />
                        </div>
                    </section>
                    <div className="flex place-content-center">
                        <button className=" bg-[#F43F5E] hover:bg-[#E11D48] text-white py-3 px-6 rounded-md transition-colors duration-200 w-full sm:w-auto cursor-pointer flex place-content-center" onClick={() => (refetch(), setShow(true))}>{t("convert")}</button>
                    </div>
                    {error ? "" : show ? <Result data={data} isLoading={isLoading} error={error} /> : null}
                </div>
            </main>
    )
}
export default Box
