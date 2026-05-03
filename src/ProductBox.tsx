export default function ProductBox() {
  return (
    <section className="py-10 px-4 bg-gray-50">
      <div className="max-w-md mx-auto">

        <div className="rounded-xl mb-8 overflow-hidden shadow-lg border border-gray-200">
          <video
            src="/fangif.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-auto object-cover"
          />
        </div>

        <h2 className="text-xl font-bold border-b pb-2 mb-4">
          What's in the box?
        </h2>

        <ul className="list-disc pl-5 text-gray-700 space-y-2">
          <li>1x Portable Rechargeable Fan</li>
          <li>1x USB Charging Cable</li>
          <li>Battery: 10,000mAh</li>
          <li>Long Lasting: Up to 12 Hours</li>
        </ul>
      </div>
    </section>
  );
}