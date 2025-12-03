import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logOut } = useAuth();

  // Theme
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "abyss");

  useEffect(() => {
    document.querySelector("html").setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleThemeToggle = () => {
    setTheme(theme === "cupcake" ? "abyss" : "cupcake");
  };

  const handleLogout = async () => {
    try {
      await logOut();
    } catch (error) {
      console.error(error);
    }
  };

  const navLinks = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/all-skills">All Skills</NavLink>
      </li>
      <li>
        <NavLink to="/about">About</NavLink>
      </li>
      <li>
        <NavLink to="/contact">Contact</NavLink>
      </li>
      <li>
        <NavLink to="/support">Support</NavLink>
      </li>
      {user && (
        <li>
          <NavLink to="/profile">My Profile</NavLink>
        </li>
      )}
    </>
  );

  return (
    <div className="sticky top-0 z-50 bg-base-200 shadow-sm backdrop-blur-md bg-opacity-90">
      <div className="navbar max-w-7xl mx-auto px-4">
        {/* Left: Logo + Mobile Menu */}
        <div className="navbar-start">
          {/* Mobile Dropdown */}
          <div className="dropdown">
            <label tabIndex={0} className="btn btn-ghost md:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </label>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
            >
              {navLinks}
            </ul>
          </div>

          <Link to="/" className="text-2xl font-bold ml-2">
            <span className="text-primary">Skill</span>Swap
          </Link>
        </div>

        {/* Center: Nav links */}
        <div className="navbar-center hidden md:flex">
          <ul className="menu menu-horizontal px-1 gap-2">{navLinks}</ul>
        </div>

        {/* Right: Theme toggle + Auth */}
        <div className="navbar-end flex items-center gap-3">
          {/*Theme Switch Button */}
          <button onClick={handleThemeToggle} className="btn btn-sm">
            {theme === "cupcake" ? "🌑" : "☀️"}
          </button>

          {!user ? (
            <>
              <Link to="/login" className="btn btn-outline btn-sm">
                Login
              </Link>
              <Link to="/signup" className="btn btn-primary btn-sm">
                Signup
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-3">
              {/* Hover effect */}
              <div
                className="tooltip tooltip-bottom"
                data-tip={user.displayName || user.email}
              >
                <div className="avatar cursor-pointer">
                  <div className="w-10 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                    {user.photoURL ? (
                      <img src={user.photoURL} alt="User" />
                    ) : (
                      <span className="flex items-center justify-center font-semibold mt-2">
                        {user.displayName
                          ? user.displayName.charAt(0).toUpperCase()
                          : user.email.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="btn btn-outline btn-sm ml-1"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;