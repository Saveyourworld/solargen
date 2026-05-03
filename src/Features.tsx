export default function Features() {
  return (
    <section className="py-10 px-4 bg-white">
      <div className="max-w-md mx-auto space-y-6">
        <h2 className="text-2xl font-bold text-center mb-6">Why You Need This Fan Today</h2>
        <div className="flex items-start">
          <div className="text-3xl mr-4">🔋</div>
          <div>
            <h3 className="font-bold text-lg">Never Suffer Heat Again</h3>
            <p className="text-gray-600">Rechargeable battery works even when they take the light.</p>
          </div>
        </div>
        <div className="flex items-start">
          <div className="text-3xl mr-4">🎒</div>
          <div>
            <h3 className="font-bold text-lg">Carry It Anywhere</h3>
            <p className="text-gray-600">Lightweight design makes it perfect for everywhere.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
