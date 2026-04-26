import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";
import { CoinContext } from "../context/CoinContext";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const { currency, setCurrency } = useContext(CoinContext);

  const currencies = {
    usd: "$",
    eur: "€",
    inr: "₹",
  };

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Features", path: "/services" },
    { name: "Pricing", path: "/portfolio" },
    { name: "Blog", path: "/pricing" },
  ];

  const handleCurrencyChange = (cur) => {
    setCurrency({
      name: cur,
      symbol: currencies[cur],
    });
    setDropdownOpen(false);
  };

  const [scrolled, setScrolled] = useState(false);

      useEffect(() => {
        const handleScroll = () => {
          setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
      }, []);

  return (
      <nav
        className={`h-[70px] sticky top-0 w-full px-6 md:px-16 lg:px-24 xl:px-32 flex items-center justify-between
                   z-30 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] transition-all duration-300 ${
          scrolled
            ? "bg-black/40 backdrop-blur-md text-white shadow-md"
            : "bg-transparent text-white"
        }`}
>   
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2">
        <img src={assets.logo} alt="logo" className="h-10 md:h-12" />
      </Link>

  
      <ul className="hidden md:flex items-center gap-8">
        {menuItems.map((item) => (
          <li key={item.name}>
            <Link to={item.path} className="hover:opacity-70">
              {item.name}
            </Link>
          </li>
        ))}
      </ul>

      <div className="hidden md:flex items-center gap-4">

        {/* Currency */}
        <div className="relative">
          <div
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="cursor-pointer border px-3 py-1 rounded flex items-center gap-2"
          >
            {currency.symbol} {currency.name.toUpperCase()}
          </div>

          {dropdownOpen && (
            <ul className="absolute right-0 mt-2 bg-white text-black rounded shadow w-[120px]">
              {Object.keys(currencies).map((cur) => (
                <li
                  key={cur}
                  onClick={() => handleCurrencyChange(cur)}
                  className="px-3 py-2 hover:bg-gray-200 cursor-pointer"
                >
                  {currencies[cur]} {cur.toUpperCase()}
                </li>
              ))}
            </ul>
          )}
        </div>

        <button className="bg-white text-gray-700 px-5 py-2 rounded-full text-sm">
          Sign Up
        </button>
      </div>

      {/* Mobile Button */}
      <button
        className="md:hidden text-2xl"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? "✕" : "☰"}
      </button>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="absolute top-[70px] left-0 w-full bg-gradient-to-br from-emerald-700 via-teal-700 to-cyan-800 p-6 md:hidden">
          <ul className="flex flex-col gap-4">
            {menuItems.map((item) => (
              <li key={item.name}>
                <Link to={item.path} onClick={() => setMobileOpen(false)}>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          <button className="bg-white text-gray-700 mt-6 w-full py-2 rounded-full">
            Sign Up
          </button>
        </div>
      )}
    </nav>
  );
}
