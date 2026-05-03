import HeroSection from "./HeroSection";
import Testimonials from "./Testimonials";
import Features from "./Features";
import ProductBox from "./ProductBox";
import OrderForm from "./OrderForm";
import Footer from "./Footer";

function App() {
  return (
    <div className="bg-gray-50 text-gray-800 font-sans antialiased">
      <HeroSection />
      <Testimonials />
      <Features />
      <ProductBox />
      <OrderForm />
      <Footer />
    </div>
  );
}

export default App;
