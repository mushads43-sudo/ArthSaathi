import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Sidebar from "@/components/Sidebar";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/Landing";
import Dashboard from "@/pages/Dashboard";
import OnboardingWizard from "@/pages/OnboardingWizard";
import AgentHub from "@/pages/AgentHub";
import VoiceAssistant from "@/pages/VoiceAssistant";
import ChatInterface from "@/pages/ChatInterface";
import FraudCenter from "@/pages/FraudCenter";
import SchemesCenter from "@/pages/SchemesCenter";
import SavingsPlanner from "@/pages/SavingsPlanner";
import Academy from "@/pages/Academy";
import InvestmentGuide from "@/pages/InvestmentGuide";
import FarmerCenter from "@/pages/FarmerCenter";
import ImpactDashboard from "@/pages/ImpactDashboard";
import Architecture from "@/pages/Architecture";
import Pitch from "@/pages/Pitch";

const queryClient = new QueryClient();

function WithSidebar({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen" style={{ background: "#060B3D" }}>
      <Sidebar />
      <main className="flex-1 ml-64 min-h-screen overflow-y-auto">
        {children}
      </main>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/onboarding" component={OnboardingWizard} />
      <Route path="/dashboard">
        {() => <WithSidebar><Dashboard /></WithSidebar>}
      </Route>
      <Route path="/agents">
        {() => <WithSidebar><AgentHub /></WithSidebar>}
      </Route>
      <Route path="/voice">
        {() => <WithSidebar><VoiceAssistant /></WithSidebar>}
      </Route>
      <Route path="/chat">
        {() => <WithSidebar><ChatInterface /></WithSidebar>}
      </Route>
      <Route path="/fraud">
        {() => <WithSidebar><FraudCenter /></WithSidebar>}
      </Route>
      <Route path="/schemes">
        {() => <WithSidebar><SchemesCenter /></WithSidebar>}
      </Route>
      <Route path="/savings">
        {() => <WithSidebar><SavingsPlanner /></WithSidebar>}
      </Route>
      <Route path="/academy">
        {() => <WithSidebar><Academy /></WithSidebar>}
      </Route>
      <Route path="/investment">
        {() => <WithSidebar><InvestmentGuide /></WithSidebar>}
      </Route>
      <Route path="/farmer">
        {() => <WithSidebar><FarmerCenter /></WithSidebar>}
      </Route>
      <Route path="/impact">
        {() => <WithSidebar><ImpactDashboard /></WithSidebar>}
      </Route>
      <Route path="/architecture">
        {() => <WithSidebar><Architecture /></WithSidebar>}
      </Route>
      <Route path="/pitch" component={Pitch} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
