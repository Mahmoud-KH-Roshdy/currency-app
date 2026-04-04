import {  QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Box from "./components/box";
import ToasterStyling from "./components/ToasterStyling";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import CurrencyProvider from "./Context/CurrencyContext";
import Footer from "./components/Footer";


function App() {
  const queryClient = new QueryClient(
  )
  return (
    <>
    <QueryClientProvider client={queryClient}>
      <CurrencyProvider>
        <div className="min-h-screen bg-[#121212] flex flex-col">
      <Box/>
      <Footer/>
        </div>
      <ToasterStyling/>
            <ReactQueryDevtools initialIsOpen={false} />
      </CurrencyProvider>
    </QueryClientProvider>
      </>
  )
}

export default App
