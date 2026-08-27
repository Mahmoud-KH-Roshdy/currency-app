import { useCurrency } from "../Context/CurrencyContext"

function BoxHeader() {
    const {amount,setAmount,t} = useCurrency();
    return (
                    <header className="flex flex-col mb-6">
                        <span className="text-sm font-medium mb-1">{t("enterAmount")}</span>
                        <input
                            type="number" 
                            min={0}
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder=""
                            className="bg-[#2D2D2D] border border-[#3E3E3E] rounded-md p-3 text-white focus:outline-none focus:ring-2 focus:ring-[#C38FFF] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        />
                    </header>
    )
}

export default BoxHeader
