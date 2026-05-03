import { useEffect, useState } from "react";

const data = [
  { text: "This fan saved me during the grid collapse. The battery actually lasts all night!", author: "- Chuks from Lagos" },
  { text: "Very solid build. I received mine in Port Harcourt just 3 days after ordering.", author: "- Preye from Rivers" },
  { text: "The air output is very strong. I use it for my baby's room and it's quiet.", author: "- Amina from Abuja" },
  { text: "Real value for money at ₦35,000. Customer service was polite and delivery was fast.", author: "- Tobi from Ikeja" },
  { text: "Exactly what I saw in the video is what I got. Thank you!", author: "- Nneka from Enugu" },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setIndex((prev) => (prev + 1) % data.length),
      4000
    );
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-10 px-4 bg-gray-100">
      <div className="max-w-md mx-auto">
        <h2 className="text-2xl font-bold text-center mb-6">
          Trusted by 1,000+ Nigerians
        </h2>

        {/* Testimonial Card */}
        <div className="bg-white p-6 rounded-lg shadow mb-6 h-32 flex flex-col justify-center transition-opacity duration-500 ease-in-out">
          <span className="text-yellow-400 text-lg mb-2">⭐⭐⭐⭐⭐</span>
          <p className="italic text-gray-700 text-sm">
            "{data[index].text}"
          </p>
          <p className="text-sm font-bold mt-2">{data[index].author}</p>
        </div>

        {/* IMAGE FROM PUBLIC FOLDER */}
        <div className="bg-white rounded-lg shadow overflow-hidden border border-gray-300">
          <img
            src="/FAN.JPG"
            alt="WhatsApp Customer Review"
            className="w-full h-auto object-cover"
          />
        </div>
      </div>
    </section>
  );
}