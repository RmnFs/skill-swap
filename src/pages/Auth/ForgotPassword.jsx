import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";

const ForgotPassword = () => {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const location = useLocation();

  // Pick up email from previous Login page 
  useEffect(() => {
    const stateEmail = location.state?.email;
    if (stateEmail) setEmail(stateEmail);
  }, [location.state]);

  const handleReset = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await resetPassword(email);
      toast.success("Password reset link sent (Check Spam too!). Opening Gmail...");

      // Open Gmail after short delay
      setTimeout(() => {
        window.open("https://mail.google.com", "_blank");
      }, 1500);
    } catch (err) {
      setError(err.message);
      toast.error("Failed to send reset link");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-[80vh] flex justify-center items-center">
      <div className="card w-full max-w-sm bg-base-100 p-8 shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-6">Reset Password</h2>

        <form onSubmit={handleReset} className="space-y-4">
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input input-bordered w-full"
          />

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-full"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        {error && <p className="text-error text-sm mt-3">{error}</p>}

        <p className="text-center mt-3 text-sm">
          <Link to="/login" className="link link-primary">
            Back to Login
          </Link>
        </p>
      </div>
    </section>
  );
};

export default ForgotPassword;