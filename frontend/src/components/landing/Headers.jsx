import { useState, useEffect } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import ProfileDropdown from "../layout/ProfileDropdown";
import Button from "../ui/Button";
import Main_logo from "../../assets/Main_logo.png";

const Headers = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isAuthenticated = false;
  const user = { name: "nihal", email: "nihalyobz@gmail.com" };
  const logout = () => {};
  const navigate = useNavigate();

  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-sm shadow-md" : "bg-white/0"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo with App Name */}
          <div className="flex items-center space-x-3">
            <div className="relative h-10 w-10 sm:h-12 sm:w-12">
              <img
                src={Main_logo}
                alt="InvoiceGenie Logo"
                className="h-full w-full object-contain drop-shadow-lg"
                style={{
                  filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))",
                  mixBlendMode: "multiply",
                }}
              />
            </div>
            <span className="text-2xl sm:text-3xl font-bold">
              <span className="text-[#1e3a5f]">Invoice</span>
              <span className="text-[#2dd4bf]">Genie</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:space-x-10">
            {["features", "testimonials", "faq"].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className="relative text-gray-600 font-medium hover:text-[#1e3a5f] transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-[#1e3a5f] after:to-[#2dd4bf] after:transition-all hover:after:w-full"
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            ))}
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            {isAuthenticated ? (
              <ProfileDropdown
                isOpen={profileDropdownOpen}
                onToggle={(e) => {
                  e.stopPropagation();
                  setProfileDropdownOpen(!profileDropdownOpen);
                }}
                avatar={user?.avatar || ""}
                companyName={user?.name || ""}
                email={user?.email || ""}
                onLogout={logout}
              />
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-800 hover:text-[#1e3a5f] font-medium transition-colors duration-200"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-gradient-to-r from-[#1e3a5f] to-[#2dd4bf] text-white px-6 py-2 rounded-lg font-medium transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-teal-400/30"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden p-2 rounded-lg text-gray-600 hover:text-[#1e3a5f] hover:bg-blue-50 transition-colors duration-200">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="w-6 h-6"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-200 shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a
              href="#features"
              className="block px-4 py-3 text-gray-600 hover:text-[#1e3a5f] hover:bg-blue-50 font-medium transition-colors duration-200"
            >
              Features
            </a>
            <a
              href="#testimonials"
              className="block px-4 py-3 text-gray-600 hover:text-[#1e3a5f] hover:bg-blue-50 font-medium transition-colors duration-200"
            >
              Testimonials
            </a>
            <a
              href="#faq"
              className="block px-4 py-3 text-gray-600 hover:text-[#1e3a5f] hover:bg-blue-50 font-medium transition-colors duration-200"
            >
              FAQ
            </a>
            <div className="border-t border-gray-200 my-2"></div>
            {isAuthenticated ? (
              <div className="p-4">
                <Button
                  onClick={() => navigate("/dashboard")}
                  className="w-full"
                >
                  Go to Dashboard
                </Button>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block px-4 py-3 text-gray-600 hover:text-[#1e3a5f] hover:bg-blue-50 font-medium transition-colors duration-200"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="block w-full text-left bg-gradient-to-r from-[#1e3a5f] to-[#2dd4bf] hover:from-[#152d47] hover:to-[#14b8a6] text-white px-4 py-3 rounded-lg font-medium transition-all duration-200"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Headers;
