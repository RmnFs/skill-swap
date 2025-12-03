import { Link } from "react-router";
import { FaHome, FaSearch, FaArrowLeft } from "react-icons/fa";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-base-100 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center">
        {/* 404 Illustration */}
        <div className="mb-8" data-aos="zoom-in">
          <h1 className="text-9xl font-bold text-primary mb-4">404</h1>
          <div className="text-6xl mb-6">🔍</div>
        </div>

        {/* Message */}
        <div className="mb-8" data-aos="fade-up">
          <h2 className="text-4xl font-bold mb-4">Oops! Page Not Found</h2>
          <p className="text-xl text-gray-600 mb-6">
            The page you're looking for seems to have wandered off.
            Don't worry, even the best explorers get lost sometimes!
          </p>
          <p className="text-lg text-gray-500">
            Let's get you back on track with some helpful options below.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12" data-aos="fade-up" data-aos-delay="100">
          <Link to="/" className="btn btn-primary gap-2">
            <FaHome /> Go to Homepage
          </Link>
          <Link to="/all-skills" className="btn btn-outline gap-2">
            <FaSearch /> Browse Skills
          </Link>
          <button onClick={() => window.history.back()} className="btn btn-ghost gap-2">
            <FaArrowLeft /> Go Back
          </button>
        </div>

        {/* Helpful Links */}
        <div className="bg-base-200 rounded-lg p-6" data-aos="fade-up" data-aos-delay="200">
          <h3 className="font-semibold text-lg mb-4">Popular Pages</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
            <Link to="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <Link to="/all-skills" className="hover:text-primary transition-colors">
              All Skills
            </Link>
            <Link to="/about" className="hover:text-primary transition-colors">
              About Us
            </Link>
            <Link to="/contact" className="hover:text-primary transition-colors">
              Contact
            </Link>
            <Link to="/support" className="hover:text-primary transition-colors">
              Support
            </Link>
            <Link to="/login" className="hover:text-primary transition-colors">
              Login
            </Link>
            <Link to="/signup" className="hover:text-primary transition-colors">
              Sign Up
            </Link>
            <a href="mailto:support@skillswap.com" className="hover:text-primary transition-colors">
              Email Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;