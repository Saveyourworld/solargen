export default function HeroSection() {
  return (
    <section className="bg-white py-10 px-4 text-center border-b-4 border-orange-500">
      <div className="max-w-md mx-auto">

        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">
          Stay Cool Anywhere – Rechargeable Portable Fan with 12-Hour Battery
        </h1>

        <p className="text-lg text-gray-600 mb-6 font-medium">
          Perfect for home, office, travel & power outages.
        </p>

        <div className="bg-black h-64 rounded-xl mb-6 overflow-hidden shadow-lg relative">
          <video
            src="/fodable.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        </div>

        <div className="mb-6">
          <p className="text-sm text-gray-500 line-through">
            Normal Price: ₦55,000
          </p>
          <p className="text-3xl font-black text-red-600">
            Promo Price: ₦35,000
          </p>
        </div>

        <a
          href="#order-form"
          className="block w-full bg-orange-600 text-white font-bold text-xl py-4 rounded-lg shadow-lg hover:bg-orange-700 transition animate-pulse"
        >
          Order Now – Pay on Delivery
        </a>
      </div>
    </section>
  );
}