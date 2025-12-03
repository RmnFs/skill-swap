import { FaEnvelope } from "react-icons/fa";
import { useState } from "react";
import toast from "react-hot-toast";

const Newsletter = () => {
    const [email, setEmail] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email) {
            toast.error("Please enter your email");
            return;
        }
        toast.success("Thank you for subscribing to our newsletter!");
        setEmail("");
    };

    return (
        <section className="bg-gradient-to-r from-primary to-secondary py-16 px-4">
            <div className="max-w-4xl mx-auto text-center text-primary-content">
                <div data-aos="fade-up">
                    <FaEnvelope className="text-6xl mx-auto mb-6" />
                    <h2 className="text-4xl font-bold mb-4">Stay Updated</h2>
                    <p className="text-xl mb-8">
                        Subscribe to our newsletter and get the latest skills, tips, and exclusive offers delivered to your inbox
                    </p>

                    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email address"
                            className="input input-bordered flex-grow text-base-content"
                            required
                        />
                        <button type="submit" className="btn btn-neutral">
                            Subscribe
                        </button>
                    </form>

                    <p className="text-sm mt-4 opacity-90">
                        We respect your privacy. Unsubscribe at any time.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Newsletter;
