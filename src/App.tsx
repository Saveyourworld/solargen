import { useState } from "react"; // 1. Added import
import HeroSection from "./HeroSection";
import Testimonials from "./Testimonials";
import Features from "./Features";
import ProductBox from "./ProductBox";
import OrderForm from "./OrderForm";
import Footer from "./Footer";

function App() {
  // 2. Define the state here (null means no modal is open)
  const [openModal, setOpenModal] = useState<"privacy" | "terms" | null>(null);

  return (
    <div className="bg-gray-50 text-gray-800 font-sans antialiased">
      <HeroSection />
      <Testimonials />
      <Features />
      <ProductBox />
      <OrderForm />
      {/* 3. Pass the setter function as a prop to Footer */}
      <Footer openModal={openModal} setOpenModal={setOpenModal} />
    </div>
  );
}

export default App;