import { Link, useLocation } from "react-router-dom";
import { FaLink } from "react-icons/fa";

export default function Navbar() {
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "Analytics", path: "/analytics" },
    { name: "Profile", path: "/profile" },
  ];

  return (
    <header className="bg-white border-b border-[#F3E5DD] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto h-16 px-6 flex items-center justify-between">
        
        {/* Logo */}

        <Link
          to="/"
          className="flex items-center gap-3"
        >
          <div className="w-11 h-11 rounded-xl bg-[#F05A4F] flex items-center justify-center text-white">
            <FaLink />
          </div>

          <h1 className="text-3xl font-bold text-gray-900">
            LinkTrim
          </h1>
        </Link>

        {/* Navigation */}

        <nav className="hidden md:flex items-center gap-10">

          {navLinks.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`font-medium transition ${
                location.pathname === item.path
                  ? "text-[#F05A4F]"
                  : "text-gray-700 hover:text-[#F05A4F]"
              }`}
            >
              {item.name}
            </Link>
          ))}

        </nav>

        {/* Auth Buttons */}

        <div className="flex items-center gap-3">

          <Link
            to="/login"
            className="
              px-6
              h-11
              flex
              items-center
              rounded-xl
              border
              border-[#F05A4F]
              text-[#F05A4F]
              font-medium
              hover:bg-[#FFF2EF]
              transition
            "
          >
            Login
          </Link>

          <Link
            to="/register"
            className="
              px-6
              h-11
              flex
              items-center
              rounded-xl
              bg-[#F05A4F]
              text-white
              font-medium
              hover:bg-[#D94B40]
              transition
            "
          >
            Register
          </Link>

        </div>
      </div>
    </header>
  );
}