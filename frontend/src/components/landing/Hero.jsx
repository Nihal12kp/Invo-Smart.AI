import { Link } from "react-router-dom";
import hero_log from "../../assets/hero.png";

const Hero = () => {
  const isAuthenticated = false;

  return (
    <section className="relative bg-[#fbfbfb] overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:60px_60px]"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#1e3a5f] leading-tight mb-6">
            AI-Powered Invoicing, Made Effortless
          </h1>

          <p className="text-base sm:text-xl text-gray-700 mb-8 leading-relaxed max-w-3xl mx-auto">
            Let Our AI create invoices from simple text, generate payment
            reminders, and provide smart insights to help you manage your
            finances.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            {isAuthenticated ? (
              <Link
                to="dashboard"
                className="bg-gradient-to-r from-[#1e3a5f] to-[#2dd4bf] text-white px-8 py-4 rounded-xl font-bold text-base sm:text-lg hover:from-[#152d47] hover:to-[#14b8a6] transition-all duration-200 hover:scale-105 hover:shadow-2xl hover:shadow-teal-400/30"
              >
                Go to Dashboard
              </Link>
            ) : (
              <Link
                to="signup"
                className="bg-gradient-to-r from-[#1e3a5f] to-[#2dd4bf] text-white px-8 py-4 rounded-xl font-bold text-base sm:text-lg hover:from-[#152d47] hover:to-[#14b8a6] transition-all duration-200 hover:scale-105 hover:shadow-2xl hover:shadow-teal-400/30"
              >
                Get Started for Free
              </Link>
            )}

            <a
              href="#features"
              className="border-2 border-[#1e3a5f] text-[#1e3a5f] px-8 py-4 rounded-xl font-bold text-base sm:text-lg hover:bg-[#1e3a5f] hover:text-white transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-[#1e3a5f]/20"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Hero Image */}
        <div className="mt-20 relative max-w-6xl mx-auto group">
          <img
            src={hero_log}
            alt="InvoiceGenie Dashboard Preview"
            className="rounded-3xl shadow-2xl shadow-[#1e3a5f]/40 border-4 border-[#2dd4bf]/30 
                       w-full scale-110 opacity-95 transition-transform duration-500 
                       group-hover:scale-115"
          />

          {/* Soft gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/10 to-transparent rounded-3xl pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
