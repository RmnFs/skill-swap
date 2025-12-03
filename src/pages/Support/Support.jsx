import { FaQuestionCircle, FaBook, FaHeadset, FaEnvelope } from "react-icons/fa";

const Support = () => {
    const faqs = [
        {
            question: "How do I get started with SkillSwap?",
            answer: "Simply create an account, browse available skills, and book a session with a provider. You can also list your own skills to teach others!"
        },
        {
            question: "Is SkillSwap free to use?",
            answer: "Creating an account and browsing skills is completely free. Skill providers set their own prices for sessions, which are clearly displayed on each skill card."
        },
        {
            question: "How do payments work?",
            answer: "Payments are processed securely through our platform. You pay when booking a session, and providers receive payment after the session is completed."
        },
        {
            question: "Can I cancel or reschedule a session?",
            answer: "Yes! You can cancel or reschedule up to 24 hours before the session starts. Check our cancellation policy for more details."
        },
        {
            question: "How do I become a skill provider?",
            answer: "Once you have an account, you can create a skill listing by providing details about what you teach, your experience, pricing, and availability."
        },
        {
            question: "What if I'm not satisfied with a session?",
            answer: "We have a satisfaction guarantee. If you're not happy with a session, contact our support team within 48 hours and we'll work to resolve the issue."
        },
        {
            question: "How are skill providers vetted?",
            answer: "All providers go through a verification process. We also have a rating and review system so you can see feedback from other learners."
        },
        {
            question: "Can I learn skills online or only in-person?",
            answer: "Both! Skill providers can offer in-person sessions, online sessions, or both. Filter by your preference when browsing skills."
        }
    ];

    return (
        <div className="min-h-screen bg-base-100">
            <div className="max-w-7xl mx-auto px-4 py-12">
                {/* Header */}
                <div className="text-center mb-16" data-aos="fade-down">
                    <h1 className="text-5xl font-bold mb-6">Support Center</h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Find answers to common questions and get the help you need
                    </p>
                </div>

                {/* Quick Links */}
                <div className="grid md:grid-cols-3 gap-6 mb-16">
                    <div className="card bg-base-200 shadow-lg hover:shadow-xl transition-shadow" data-aos="zoom-in">
                        <div className="card-body text-center">
                            <div className="flex justify-center mb-4">
                                <FaBook className="text-5xl text-primary" />
                            </div>
                            <h3 className="card-title justify-center text-xl mb-2">Documentation</h3>
                            <p className="text-gray-600 mb-4">
                                Comprehensive guides and tutorials to help you get the most out of SkillSwap
                            </p>
                            <button className="btn btn-outline btn-sm">View Docs</button>
                        </div>
                    </div>

                    <div className="card bg-base-200 shadow-lg hover:shadow-xl transition-shadow" data-aos="zoom-in" data-aos-delay="100">
                        <div className="card-body text-center">
                            <div className="flex justify-center mb-4">
                                <FaHeadset className="text-5xl text-primary" />
                            </div>
                            <h3 className="card-title justify-center text-xl mb-2">Live Chat</h3>
                            <p className="text-gray-600 mb-4">
                                Chat with our support team in real-time for immediate assistance
                            </p>
                            <button className="btn btn-outline btn-sm">Start Chat</button>
                        </div>
                    </div>

                    <div className="card bg-base-200 shadow-lg hover:shadow-xl transition-shadow" data-aos="zoom-in" data-aos-delay="200">
                        <div className="card-body text-center">
                            <div className="flex justify-center mb-4">
                                <FaEnvelope className="text-5xl text-primary" />
                            </div>
                            <h3 className="card-title justify-center text-xl mb-2">Email Support</h3>
                            <p className="text-gray-600 mb-4">
                                Send us an email and we'll respond within 24 hours
                            </p>
                            <a href="/contact" className="btn btn-outline btn-sm">Contact Us</a>
                        </div>
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="mb-16" data-aos="fade-up">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold mb-4">
                            <FaQuestionCircle className="inline mr-3 text-primary" />
                            Frequently Asked Questions
                        </h2>
                        <p className="text-lg text-gray-600">
                            Quick answers to questions you may have
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto space-y-4">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className="collapse collapse-plus bg-base-200"
                                data-aos="fade-up"
                                data-aos-delay={index * 50}
                            >
                                <input type="radio" name="faq-accordion" />
                                <div className="collapse-title text-xl font-medium">
                                    {faq.question}
                                </div>
                                <div className="collapse-content">
                                    <p className="text-gray-600">{faq.answer}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Contact Support */}
                <div className="bg-gradient-to-r from-primary to-secondary text-primary-content rounded-lg p-8 text-center" data-aos="zoom-in">
                    <h2 className="text-3xl font-bold mb-4">Still Need Help?</h2>
                    <p className="text-lg mb-6">
                        Can't find what you're looking for? Our support team is here to help!
                    </p>
                    <div className="flex gap-4 justify-center flex-wrap">
                        <a href="/contact" className="btn btn-neutral">
                            Contact Support
                        </a>
                        <button className="btn btn-outline btn-neutral">
                            Schedule a Call
                        </button>
                    </div>
                </div>

                {/* Additional Resources */}
                <div className="mt-16 grid md:grid-cols-2 gap-8">
                    <div className="bg-base-200 p-6 rounded-lg" data-aos="fade-right">
                        <h3 className="text-2xl font-bold mb-4">For Learners</h3>
                        <ul className="space-y-2 text-gray-600">
                            <li>• How to book a session</li>
                            <li>• Finding the right skill provider</li>
                            <li>• Payment and refund policies</li>
                            <li>• Leaving reviews and ratings</li>
                            <li>• Managing your learning schedule</li>
                        </ul>
                    </div>

                    <div className="bg-base-200 p-6 rounded-lg" data-aos="fade-left">
                        <h3 className="text-2xl font-bold mb-4">For Providers</h3>
                        <ul className="space-y-2 text-gray-600">
                            <li>• Creating your skill listing</li>
                            <li>• Setting your availability</li>
                            <li>• Pricing strategies</li>
                            <li>• Managing bookings</li>
                            <li>• Building your reputation</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Support;
