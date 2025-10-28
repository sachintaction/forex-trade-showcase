
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import Trading from "./pages/Trading";
import Account from "./pages/Account";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Payments from "./pages/Payments";
import Help from "./pages/Help";
import CopyTrading from "./pages/CopyTrading";
import AdminTerminal from "./pages/AdminTerminal";
import NotFound from "./pages/NotFound";
import Auth from "./pages/Auth";
import ClientArea from "./pages/ClientArea";
import TradingAccounts from "./pages/client/TradingAccounts";
import Upgrade from "./pages/client/Upgrade";
import Funds from "./pages/client/Funds";
import Tools from "./pages/client/Tools";
import Partners from "./pages/client/Partners";
import Platforms from "./pages/client/Platforms";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/trading" element={<Trading />} />
          <Route path="/account" element={<Account />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/help" element={<Help />} />
          <Route path="/copy-trading" element={<CopyTrading />} />
          <Route path="/admin" element={<AdminTerminal />} />
          <Route path="/client" element={<ClientArea />}>
            <Route path="trading-accounts" element={<TradingAccounts />} />
            <Route path="upgrade" element={<Upgrade />} />
            <Route path="funds" element={<Funds />} />
            <Route path="tools" element={<Tools />} />
            <Route path="partners" element={<Partners />} />
            <Route path="platforms" element={<Platforms />} />
          </Route>
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
