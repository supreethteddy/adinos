
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import OurSolutions from "./pages/OurSolutions";
import Sustainability from "./pages/Sustainability";
import Career from "./pages/Career";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import FuelSolutions from "./pages/products/FuelSolutions";
import FuelAdditives from "./pages/products/FuelAdditives";
import RenewableFuels from "./pages/products/RenewableFuels";
import LubricantSolutions from "./pages/products/LubricantSolutions";
import IndustrialChemicals from "./pages/products/IndustrialChemicals";
import PetroleumProducts from "./pages/products/PetroleumProducts";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/fuel-solutions" element={<FuelSolutions />} />
            <Route path="/products/fuel-additives" element={<FuelAdditives />} />
            <Route path="/products/renewable-fuels" element={<RenewableFuels />} />
            <Route path="/products/lubricant-solutions" element={<LubricantSolutions />} />
            <Route path="/products/industrial-chemicals" element={<IndustrialChemicals />} />
            <Route path="/products/petroleum-products" element={<PetroleumProducts />} />
            <Route path="/our-solutions" element={<OurSolutions />} />
            <Route path="/sustainability" element={<Sustainability />} />
            <Route path="/career" element={<Career />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
