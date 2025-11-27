import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import DedicatedSupport from "./pages/features/DedicatedSupport";
import ExperiencedDevelopers from "./pages/features/ExperiencedDevelopers";
import FlexibleContract from "./pages/features/FlexibleContract";
import ProperSecurity from "./pages/features/ProperSecurity";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/features/dedicated-support" element={<DedicatedSupport />} />
          <Route path="/features/experienced-developers" element={<ExperiencedDevelopers />} />
          <Route path="/features/flexible-contract" element={<FlexibleContract />} />
          <Route path="/features/proper-security" element={<ProperSecurity />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
