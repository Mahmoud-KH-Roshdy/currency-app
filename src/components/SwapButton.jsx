import { useCurrency } from "../Context/CurrencyContext";

function SwapButton() {
    const { fromcur, toCur, setFromCur, setToCur } = useCurrency();

    const handleSwap = () => {
        setFromCur(toCur);
        setToCur(fromcur);
    };

    return (
        <button
            onClick={handleSwap}
            className="p-2 rounded-full cursor-pointer relative top-2.5 hover:bg-[#3E3E3E] mt-1 sm:m-0 transition-colors duration-200 "
            aria-label="Swap currencies"
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-white"
            >
                <path d="M7 16V4M7 4L3 8M7 4l4 4" />
                <path d="M17 8v12m0 0l4-4m-4 4l-4-4" />
            </svg>
        </button>
    );
}

export default SwapButton;
