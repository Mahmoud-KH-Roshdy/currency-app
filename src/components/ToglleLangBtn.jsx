import { useCurrency } from "../Context/CurrencyContext";

function ToglleLangBtn() {
      const { lang, setLang } = useCurrency();
    return (
        <button
            onClick={() => setLang(lang === "ar" ? "en" : "ar")}
            className="fixed top-4 right-4 sm:right-6 px-4 py-2 bg-[#2D2D2D] border border-[#3E3E3E] text-white text-sm font-medium rounded-full hover:bg-[#3E3E3E] hover:border-[#C38FFF] transition-colors duration-200 cursor-pointer flex items-center gap-2 z-10"
        >
            <span className="text-base">🌐</span>
            {lang === "ar" ? "English" : "عربي"}
        </button>
    );
}

export default ToglleLangBtn;
