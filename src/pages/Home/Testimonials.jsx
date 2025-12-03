import { FaStar } from "react-icons/fa";

const Testimonials = () => {
    const testimonials = [
        {
            id: 1,
            name: "Sarah Johnson",
            role: "Learned Guitar",
            image: "https://i.pravatar.cc/150?img=1",
            rating: 5,
            text: "SkillSwap connected me with an amazing guitar teacher. In just 3 months, I went from complete beginner to playing my favorite songs!",
        },
        {
            id: 2,
            name: "Michael Chen",
            role: "Python Student",
            image: "https://i.pravatar.cc/150?img=13",
            rating: 5,
            text: "The Python course was exactly what I needed. My instructor was patient, knowledgeable, and made coding fun. Highly recommend!",
        },
        {
            id: 3,
            name: "Emma Williams",
            role: "Yoga Enthusiast",
            image: "https://i.pravatar.cc/150?img=5",
            rating: 5,
            text: "I found the perfect yoga instructor through SkillSwap. The sessions are personalized and have greatly improved my flexibility and peace of mind.",
        },
        {
            id: 4,
            name: "David Martinez",
            role: "Coffee Lover",
            image: "https://i.pravatar.cc/150?img=12",
            rating: 5,
            text: "The barista workshop was incredible! Now I can make café-quality coffee at home. Worth every penny!",
        },
    ];

    return (
        <section className="max-w-7xl mx-auto px-4 py-16">
            <div className="text-center mb-12" data-aos="fade-up">
                <h2 className="text-4xl font-bold mb-4">What Our Community Says</h2>
                <p className="text-xl text-gray-600">
                    Real stories from real learners who transformed their skills
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {testimonials.map((testimonial, index) => (
                    <div
                        key={testimonial.id}
                        className="card bg-base-200 shadow-lg"
                        data-aos="fade-up"
                        data-aos-delay={index * 100}
                    >
                        <div className="card-body">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="avatar">
                                    <div className="w-16 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                                        <img src={testimonial.image} alt={testimonial.name} />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">{testimonial.name}</h3>
                                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                                </div>
                            </div>

                            <div className="flex gap-1 mb-3">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <FaStar key={i} className="text-yellow-500" />
                                ))}
                            </div>

                            <p className="text-gray-700 italic">"{testimonial.text}"</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Testimonials;
