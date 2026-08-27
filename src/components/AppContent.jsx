import { useCurrency } from "../Context/CurrencyContext";
import Box from "./Box";
import Footer from "./Footer";
import ToglleLangBtn from "./ToglleLangBtn";
function AppContent() {
  const { lang } = useCurrency();
  return (
    <div
      className="min-h-screen bg-[#121212] flex flex-col"
      dir={lang === "ar" ? "rtl" : "ltl"}
    >
      <ToglleLangBtn/>
      <Box />
      <Footer />
    </div>
  );
}

export default AppContent;
