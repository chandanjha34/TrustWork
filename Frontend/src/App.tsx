import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import CreateProject from "./pages/CreateProject";
import Discover from "./pages/Discover";
import InterestedFreelancers from "./pages/InterestedFreelancers";
import PrivateChat from "./pages/PrivateChat";
import CreateEscrow from "./pages/CreateEscrow";
import EscrowAccept from "./pages/EscrowAccept";
import ActiveProject from "./pages/ActiveProject";
import Reputation from "./pages/Reputation";
import Dispute from "./pages/Dispute";
import Negotiations from "./pages/Negotiations";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create-project" element={<CreateProject />} />
          <Route path="/project" element={<Discover />} />
          <Route path="/interested/:projectId" element={<InterestedFreelancers />} />
          <Route path="/chat/:chatId" element={<PrivateChat />} />
          <Route path="/escrow/create" element={<CreateEscrow />} />
          <Route path="/escrow/:escrowId" element={<EscrowAccept />} />
          <Route path="/project/:projectId" element={<ActiveProject />} />
          <Route path="/profile" element={<Reputation />} />
          <Route path="/dispute/:disputeId" element={<Dispute />} />
          <Route path="/negotiations" element={<Negotiations />} />
          <Route path="/interest/:projectId" element={<InterestedFreelancers />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
