import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";

export default function OrderForm() {
  const [quantity, setQuantity] = useState<number>(1);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const unitPrice = 35000;
  const originalPrice = 45000; 
  const total = unitPrice * quantity;
  const totalSaved = (originalPrice - unitPrice) * quantity;

  const whatsappNumber = "2349064543927";

  const otherProducts = [
    { id: 1, name: "Solar Generator", link: "#", img: "🔌" },
    { id: 2, name: "Inverter Battery", link: "#", img: "🔋" },
    { id: 3, name: "Industrial Fan", link: "#", img: "🌬️" },
  ];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;
    
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const fullName = formData.get("customer_name") as string;
    const phone = formData.get("customer_phone") as string;
    const address = formData.get("customer_address") as string;
    const state = formData.get("customer_note") as string;

    const message = `
🛒 NEW ORDER (ORIGINAL Portable Fan)

👤 Name: ${fullName}
📞 Phone: ${phone}
📍 Address: ${address}
🗺️ State: ${state}
📦 Quantity: ${quantity}
💰 Total: ₦${total.toLocaleString()}

Please confirm availability.
    `.trim();

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    try {
      emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current!,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      ).then(
        () => console.log("Email sent successfully"),
        (err) => console.warn("Email failed (likely CORS), but order proceeding via WhatsApp.", err)
      );

      // Show success UI immediately
      setShowModal(true);
      window.open(whatsappURL, "_blank");

    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="order-form" className="py-10 px-4 bg-white shadow-inner relative">
      <div className="max-w-md mx-auto">
        <div className="bg-red-100 text-red-700 p-3 rounded text-center font-bold mb-6 animate-pulse">
          ⚠️ Only 17 Units Left — Delivery Closing Soon!
        </div>

        <h2 className="text-2xl font-black text-center mb-2 text-gray-900">Secure Yours Now</h2>

        <form 
          ref={formRef} 
          onSubmit={handleSubmit} 
          className="bg-gray-50 p-6 rounded-xl border border-gray-200 shadow-sm"
        >
          <input type="text" name="customer_name" placeholder="Full Name" className="w-full mb-3 p-3 border rounded" required />
          <input type="tel" name="customer_phone" placeholder="Phone Number" className="w-full mb-3 p-3 border rounded" required />
          <input type="email" name="customer_email" placeholder="Email Address (Optional)" className="w-full mb-3 p-3 border rounded" />
          <input type="text" name="customer_address" placeholder="Delivery Address" className="w-full mb-3 p-3 border rounded" required />
          <input type="text" name="customer_note" placeholder="State" className="w-full mb-3 p-3 border rounded" required />

          <label className="block text-sm font-bold text-gray-700 mb-1">Quantity</label>
          <input type="number" name="quantity" value={quantity} min="1" className="w-full p-3 border mb-3 rounded text-gray-900" onChange={(e) => setQuantity(Number(e.target.value))} />

          <input type="hidden" name="order_items" value={`${quantity}x FORME ORIGINAL Portable Fan`} />
          <input type="hidden" name="order_total" value={total.toLocaleString()} />
          <input type="hidden" name="total_saved" value={totalSaved.toLocaleString()} />
          <input type="hidden" name="time" value={new Date().toLocaleString()} />

          <div className="bg-blue-50 p-3 rounded mb-4 text-sm">
            <div className="font-bold text-gray-900">Total: ₦{total.toLocaleString()}</div>
            <div className="text-xs text-gray-500">You are saving ₦{totalSaved.toLocaleString()} today!</div>
          </div>

          <button 
            type="submit" 
            disabled={loading} 
            className={`w-full text-white font-bold text-xl py-4 rounded-lg transition ${
              loading ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {loading ? "Processing Order..." : "Order Now – Pay on Delivery"}
          </button>
        </form>
      </div>

      {/* --- SUCCESS MODAL --- */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl relative animate-in fade-in zoom-in duration-300">
            
            <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-black text-2xl">&times;</button>

            <div className="text-center">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-xl font-bold text-gray-900">Congratulations!</h3>
              <p className="text-gray-600 mt-2 text-sm">Your order has been received. Our agent will reach out to you shortly.</p>
            </div>

            <hr className="my-6 border-gray-100" />

            <p className="text-xs font-bold uppercase text-gray-400 mb-3 tracking-widest text-center">Other products you may like</p>

            <div className="grid grid-cols-3 gap-2">
              {otherProducts.map((p) => (
                <a key={p.id} href={p.link} className="flex flex-col items-center p-2 rounded-lg bg-gray-50 hover:bg-green-50 border border-transparent hover:border-green-200 transition-all">
                  <span className="text-2xl">{p.img}</span>
                  <span className="text-[10px] mt-1 text-center font-bold text-gray-700 leading-tight">{p.name}</span>
                </a>
              ))}
            </div>

            <div className="mt-6 space-y-4">
              <button onClick={() => setShowModal(false)} className="w-full py-4 bg-green-600 text-white rounded-xl font-bold text-md hover:bg-green-700 transition shadow-md">
                Order Again
              </button>
              
              <div className="flex flex-col items-center gap-3">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Follow us for updates</p>
                <div className="flex justify-center gap-6">
                  <a href="#" className="flex flex-col items-center text-blue-600 hover:opacity-80">
                    <span className="text-xl font-black">fb</span>
                    <span className="text-[10px] font-bold">Facebook</span>
                  </a>
                  <a href="#" className="flex flex-col items-center text-pink-600 hover:opacity-80">
                    <span className="text-xl font-black">ig</span>
                    <span className="text-[10px] font-bold">Instagram</span>
                  </a>
                  <a href="#" className="flex flex-col items-center text-black hover:opacity-80">
                    <span className="text-xl font-black">tk</span>
                    <span className="text-[10px] font-bold">TikTok</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}