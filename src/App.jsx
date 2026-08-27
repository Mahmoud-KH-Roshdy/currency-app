import {  QueryClient, QueryClientProvider } from "@tanstack/react-query";

import ToasterStyling from "./components/ToasterStyling";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import CurrencyProvider from "./Context/CurrencyContext";
import AppContent from "./components/AppContent";



function App() {

  const queryClient = new QueryClient(
  )
  return (
    <>
    <QueryClientProvider client={queryClient}>
      <CurrencyProvider>
    <AppContent/>
      <ToasterStyling/>
            <ReactQueryDevtools initialIsOpen={false} />
      </CurrencyProvider>
    </QueryClientProvider>
      </>
  )
}

export default App
