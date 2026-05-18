import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Portfolio from "./pages/Portfolio";
import NotFound from "./pages/NotFound";
import Login from "./pages/admin/Login";
import Setup from "./pages/admin/Setup";
import Dashboard from "./pages/admin/Dashboard";
import LeadsManager from "./pages/admin/LeadsManager";
import ServicesManager from "./pages/admin/ServicesManager";
import CasesManager from "./pages/admin/CasesManager";
import GalleryManager from "./pages/admin/GalleryManager";
import SettingsManager from "./pages/admin/SettingsManager";
import TechManager from "./pages/admin/TechManager";
import DoctorsManager from "./pages/admin/DoctorsManager";
import SectionManager from "./pages/admin/SectionManager";
import HomepageContent from "./pages/admin/HomepageContent";
import TestimonialsManager from "./pages/admin/TestimonialsManager";
import UsersManager from "./pages/admin/UsersManager";
import ProtectedRoute from "./components/admin/ProtectedRoute";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/portfolio" element={<Portfolio />} />
          
          {/* Admin Routes */}
          <Route path="/admin/setup" element={<Setup />} />
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin/dashboard" element={ <ProtectedRoute><Dashboard /></ProtectedRoute> } />
          <Route path="/admin/leads" element={ <ProtectedRoute><LeadsManager /></ProtectedRoute> } />
          <Route path="/admin/content" element={ <ProtectedRoute><HomepageContent /></ProtectedRoute> } />
          <Route path="/admin/sections" element={ <ProtectedRoute><SectionManager /></ProtectedRoute> } />
          <Route path="/admin/services" element={ <ProtectedRoute><ServicesManager /></ProtectedRoute> } />
          <Route path="/admin/cases" element={ <ProtectedRoute><CasesManager /></ProtectedRoute> } />
          <Route path="/admin/tech" element={ <ProtectedRoute><TechManager /></ProtectedRoute> } />
          <Route path="/admin/doctors" element={ <ProtectedRoute><DoctorsManager /></ProtectedRoute> } />
          <Route path="/admin/testimonials" element={ <ProtectedRoute><TestimonialsManager /></ProtectedRoute> } />
          <Route path="/admin/gallery" element={ <ProtectedRoute><GalleryManager /></ProtectedRoute> } />
          <Route path="/admin/settings" element={ <ProtectedRoute><SettingsManager /></ProtectedRoute> } />
          <Route path="/admin/users" element={ <ProtectedRoute><UsersManager /></ProtectedRoute> } />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;