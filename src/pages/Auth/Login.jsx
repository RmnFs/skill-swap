import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { FcGoogle } from "react-icons/fc";

const Login = () => {
  const { logIn, googleLogin } = useAuth();
  const [email, setEmail] = useState(""); 
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleLogin = async (e) => {
    e.preventDefault();
    const form = e.target;
    const password = form.password.value;
    setError("");

    try {
      await logIn(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      let msg = "Login failed. Please try again.";
      if (err.code === "auth/invalid-credential") {
        msg = "Incorrect email or password.";
      } else if (err.code === "auth/user-not-found") {
        msg = "No account found with this email.";
      } else if (err.code === "auth/wrong-password") {
        msg = "Invalid password, please try again.";
      } else if (err.code === "auth/too-many-requests") {
        msg = "Too many failed attempts. Please try again later.";
      } else if (err.code === "auth/network-request-failed") {
        msg = "Network error. Check your internet connection.";
      } else {
        msg = err.message.replace("Firebase:", "").trim();
      }
      setError(msg);
    }
  };

  const handleGoogle = async () => {
    try {
      await googleLogin();
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-[80vh] flex justify-center items-center">
      <div className="card w-full max-w-sm shadow-lg bg-base-100 p-8">
        <h2 className="text-2xl font-bold text-center mb-6">Welcome Back</h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input input-bordered w-full"
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              required
              className="input input-bordered w-full pr-12 focus:z-0"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-3 flex items-center text-xl text-gray-500 hover:text-gray-700 focus:outline-none z-10"
            >
              {showPassword ? "🙈" : "🙉"}
            </button>
          </div>

          {error && <p className="text-error text-sm">{error}</p>}

          <button type="submit" className="btn btn-primary w-full mt-2">
            Login
          </button>
        </form>

        <div className="text-center mt-3">
          {/* passs  email via state */}
          <Link
            to="/forgot-password"
            state={{ email }}
            className="text-sm link link-hover text-primary"
          >
            Forgot Password?
          </Link>
        </div>

        <div className="divider">OR</div>
        <button
          onClick={handleGoogle}
          className="btn btn-outline outline-red-500 w-full"
        >
          <FcGoogle /> Continue with Google
        </button>

        <p className="text-center mt-3 text-sm">
          Don’t have an account?{" "}
          <Link to="/signup" className="link link-hover text-primary">
            Signup
          </Link>
        </p>

        <div className="text-center mt-4">
          <Link to="/" className="link link-hover text-primary">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;