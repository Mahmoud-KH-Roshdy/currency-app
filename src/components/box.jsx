import { useEffect, useState } from "react"
import Loading from "./loading";
import Result from "./result";
import ErrorDisplay from "./ErrorDisplay";
const apiKey = import.meta.env.VITE_API_KEY;
function Box() {
    const [amount, setAmount] = useState(1);
    const [fromcur, setFromcur] = useState("USD");
    const [toCur, setToCur] = useState("EGP");
    const [convert, setConvert] = useState(0)
    const [isLoading, setIsLoading] = useState(false);
    const [error,setError] = useState(null)
    useEffect(
        function () {
            async function fetchData() {
                try {
                    setError(null)
                    setIsLoading(true);
                    if(amount <= 0)  throw  new Error("Please enter value above 0");
                    const res = await fetch(` https://v6.exchangerate-api.com/v6/${apiKey}/pair/${fromcur}/${toCur}/${amount}`);
                    if (!res.ok) { throw new Error("Something went wrong") }
                    const data = await res.json();
                    setConvert(data.conversion_result);
                }
                catch (err) {
                    console.error(err.message);
                    setError(err.message)
                }
                finally {
                    setIsLoading(false);
                }
            }
            fetchData()
        }
        , [amount, fromcur, toCur])

    return (
        <main className="text-[#DFDFDF] flex items-center justify-center min-h-screen bg-[#121212] p-4">
            <div className="box shadow-lg shadow-neutral-800 w-full max-w-xs md:max-w-md bg-[#1E1E1E] p-6 rounded-xl">
                <header className="flex flex-col mb-6">
                    <span className="text-sm font-medium mb-1">Enter amount</span>
                    <input
                        type="text"
                        value={amount}
                        onChange={(e) => setAmount(Number(e.target.value))}
                        placeholder=""
                        className="bg-[#2D2D2D] border border-[#3E3E3E] rounded-md p-3 text-white focus:outline-none focus:ring-2 focus:ring-[#C38FFF]"
                    />
                </header>

                <section className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                    <div className="w-full sm:w-auto sm:flex-1">
                        <span className="block text-sm font-medium mb-1">From</span>
                        <select
                            value={fromcur}
                            onChange={(e) => setFromcur(e.target.value)}
                            className="w-full bg-[#2D2D2D] border border-[#3E3E3E] rounded-md p-2 text-white focus:outline-none focus:ring-2 focus:ring-[#C38FFF]"
                        >
                            <option>Select currency</option>
                            <option value="EGP">EGP</option>
                            <option value="SAR">SAR</option>
                            <option value="USD">USD</option>
                            <option value="EUR">EUR</option>
                        </select>
                    </div>

                    <div className="w-full sm:w-auto sm:flex-1">
                        <span className="block text-sm font-medium mb-1">To</span>
                        <select
                            value={toCur}
                            onChange={(e) => setToCur(e.target.value)}
                            className="w-full bg-[#2D2D2D] border border-[#3E3E3E] rounded-md p-2 text-white focus:outline-none focus:ring-2 focus:ring-[#C38FFF]"
                        >
                            <option >Select currency</option>
                            <option value="EGP">EGP</option>
                            <option value="SAR">SAR</option>
                            <option value="USD">USD</option>
                            <option value="EUR">EUR</option>
                        </select>
                    </div>
                </section>
                
                {isLoading ? <Loading /> : error ?  <ErrorDisplay error ={error}/> : <Result amount={amount} fromcur={fromcur} toCur={toCur} convert={convert} />
                }
            </div>
        </main>
    )
}
export default Box