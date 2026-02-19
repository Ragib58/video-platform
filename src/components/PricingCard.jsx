export default function PricingCard({ title, price, features }) {
  return (
    <div className="bg-white shadow-xl rounded-2xl p-6 text-center">
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-3xl font-bold text-blue-600 mb-4">{price}</p>

      <ul className="mb-6 space-y-2">
        {features.map((f, i) => (
          <li key={i}>{f}</li>
        ))}
      </ul>

      <button className="bg-blue-600 text-white px-6 py-2 rounded-xl w-full">
        Buy Now
      </button>
    </div>
  );
}

