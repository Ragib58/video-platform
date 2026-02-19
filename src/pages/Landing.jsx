import PricingCard from "../components/PricingCard";

export default function Landing() {
  return (
    <div className="pt-18 pb-24">

      {/* ================= HERO ================= */}
      <section
        className="h-screen bg-cover bg-center relative flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1492724441997-5dc865305da7')",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Content */}
        <div className="relative text-center text-white px-6 max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Stream. Upload. Share.
          </h1>

          <p className="text-lg md:text-xl text-gray-200 mb-8">
            Experience ultra-fast streaming and seamless video hosting
            with our next generation platform.
          </p>

          <button className="bg-blue-600 hover:bg-blue-700 transition px-8 py-3 rounded-full text-lg font-semibold shadow-lg">
            Get Started
          </button>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section className="max-w-6xl mx-auto py-24 px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-bold mb-6">
            About Our Platform
          </h2>

          <p className="text-gray-600 leading-relaxed mb-4">
            Our video platform provides powerful hosting, lightning-fast
            streaming, and secure storage for creators and businesses.
          </p>

          <p className="text-gray-600 leading-relaxed">
            Designed with modern technology, we ensure smooth playback,
            stunning UI, and scalability for millions of users.
          </p>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1587614382346-4ec70e388b28"
            className="rounded-3xl shadow-2xl"
          />
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-16">
            Why Choose Us
          </h2>

          <div className="grid md:grid-cols-3 gap-10">

            <div className="bg-white p-8 rounded-3xl shadow hover:shadow-xl transition">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-3">Fast Streaming</h3>
              <p className="text-gray-600">
                Ultra-low latency playback with optimized video delivery.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow hover:shadow-xl transition">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-bold mb-3">Secure Hosting</h3>
              <p className="text-gray-600">
                Advanced encryption and safe storage for your content.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow hover:shadow-xl transition">
              <div className="text-4xl mb-4">🌎</div>
              <h3 className="text-xl font-bold mb-3">Global Access</h3>
              <p className="text-gray-600">
                Deliver your videos worldwide with blazing speed.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= PRICING ================= */}
      <section className="py-24 max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16">
          Pricing Plans
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          <PricingCard
            title="Basic"
            price="$9/mo"
            features={[
              "5 Upload",
              "720p Quality",
              "Basic Support",
            ]}
          />

          <div className="scale-105">
            <PricingCard
              title="Standard"
              price="$19/mo"
              features={[
                "20 Upload",
                "1080p Quality",
                "Priority Support",
              ]}
            />
          </div>

          <PricingCard
            title="Premium"
            price="$49/mo"
            features={[
              "Unlimited Upload",
              "4K Quality",
              "24/7 Support",
            ]}
          />

        </div>
      </section>

    </div>
  );
}
