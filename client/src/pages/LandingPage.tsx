import FeatureCard from "../components/FeatureCard";
import Navbar from "../components/Navbar";

const FEATURES = [
  {
    
    title: "Live Tracking",
    description:
      "Real-time location updates pushed every 3 seconds over WebSocket, rendered on a map with automatic reconnect on drop.",
  },
  {
   
    title: "Multiple Payment Options",
    description:
      "Support for multiple payment methods so customers can pay the way that suits them best.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F7F0E8] text-[#1C1B19] antialiased selection:bg-[#41594A]/15">
      <div className="mx-auto max-w-6xl px-6 pt-8 sm:px-10">
        
      </div>

      <Navbar showSectionLinks />

      <main id="top" className="mx-auto max-w-6xl px-6 pb-20 sm:px-10">
        <section id="overview" className="py-16 sm:py-24">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#5C574F]">
            Welcome to Shramii
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight tracking-tight sm:text-6xl">
            Deliver Smarter. Every Step of the Way.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#4A4640] sm:text-lg">
            Real-time visibility and flexible checkout built to keep every delivery on track.
          </p>
          <div className="mt-8">
            <a
              href="#features"
              className="inline-flex items-center bg-[#1C1B19] px-5 py-2.5 text-sm font-medium text-[#F7F0E8] transition-opacity hover:opacity-90"
            >
              Features provided
            </a>
          </div>
        </section>

        <hr className="border-[#1C1B19]/15" />

        <section id="features" className="py-20">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#5C574F]">
            Features Provided
          </p>
          <h2 className="mt-3 font-serif text-3xl">
            Built for live operations.
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {FEATURES.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </section>

        <hr className="border-[#1C1B19]/15" />

        <section id="contact" className="py-20 text-center">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#5C574F]">
            Contact
          </p>
          <h2 className="mt-3 font-serif text-3xl">Get in touch.</h2>
          <p className="mt-3 text-sm text-[#4A4640]">
            Questions or feedback? Reach us at{" "}
            <a
              href="mailto:shrami.support@gmail.com"
              className="font-medium text-[#1C1B19] underline decoration-[#41594A] underline-offset-4 hover:opacity-80"
            >
              shrami.support@gmail.com
            </a>
          </p>
        </section>
      </main>
    </div>
  );
}
