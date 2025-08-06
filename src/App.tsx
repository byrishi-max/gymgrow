import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Testimonials from "./pages/Testimonials";
import Pricing from "./pages/Pricing";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Consultation from "./pages/Consultation";
import Team from "./pages/Team";
import FAQ from "./pages/FAQ";
import Privacy from "./pages/Privacy";
import NotFound from "./pages/NotFound";
import LocalSEO from "./pages/services/LocalSEO";
import SocialMediaMarketing from "./pages/services/SocialMediaMarketing";
import GoogleAds from "./pages/services/GoogleAds";
import FacebookAds from "./pages/services/FacebookAds";
import WebsiteDesign from "./pages/services/WebsiteDesign";
import LeadGeneration from "./pages/services/LeadGeneration";
import ContentMarketing from "./pages/services/ContentMarketing";
import Analytics from "./pages/services/Analytics";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/local-seo" element={<LocalSEO />} />
          <Route path="/services/social-media-marketing" element={<SocialMediaMarketing />} />
          <Route path="/services/google-ads" element={<GoogleAds />} />
          <Route path="/services/facebook-ads" element={<FacebookAds />} />
          <Route path="/services/website-design" element={<WebsiteDesign />} />
          <Route path="/services/lead-generation" element={<LeadGeneration />} />
          <Route path="/services/content-marketing" element={<ContentMarketing />} />
          <Route path="/services/analytics-reporting" element={<Analytics />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/consultation" element={<Consultation />} />
          <Route path="/team" element={<Team />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
