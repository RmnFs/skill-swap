import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../../context/AuthContext";

const Signup = () => {
    const { signUp, updateUserProfile, googleLogin } = useAuth();
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const email = form.email.value;
        const photo = form.photo.value;
        const password = form.password.value;
        setError("");

        const valid =
            /[A-Z]/.test(password) &&
            /[a-z]/.test(password) &&
            password.length >= 6;

        if (!valid) {
            setError(
                "Password must have at least 6 characters, 1 uppercase and 1 lowercase letter."
            );
            return;
        }

        try {
            const result = await signUp(email, password);
            await updateUserProfile({ displayName: name, photoURL: photo });
            navigate("/");
        } catch (err) {
            let msg = "Something Went wrong please try again later or try with Google";
            setError(msg);
        }
    };

    const handleGoogle = async () => {
        try {
            await googleLogin();
            navigate("/");
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="min-h-[80vh] flex justify-center items-center">
            <div className="card w-full max-w-sm shadow-lg bg-base-100 p-8">
                <h2 className="text-xl font-bold text-center mb-6">Create your account and start sharing your skills today!</h2>

                <form onSubmit={handleSignup} className="space-y-3">
                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        required
                        className="input input-bordered w-full"
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        required
                        className="input input-bordered w-full"
                    />
                    <input
                        type="text"
                        name="photo"
                        placeholder="Photo URL"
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
                        Register
                    </button>
                </form>

                <div className="divider">OR</div>
                <button onClick={handleGoogle} className="btn btn-outline w-full">
                    Continue with Google
                </button>

                <p className="text-center mt-3 text-sm">
                    Already have an account?{" "}
                    <Link to="/login" className="link link-hover text-primary">
                        Login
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

export default Signup;