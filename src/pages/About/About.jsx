import { FaUsers, FaHandshake, FaGraduationCap, FaRocket } from "react-icons/fa";

const About = () => {
    return (
        <div className="min-h-screen bg-base-100">
            <div className="max-w-7xl mx-auto px-4 py-12">
                {/* Hero Section */}
                <div className="text-center mb-16" data-aos="fade-down">
                    <h1 className="text-5xl font-bold mb-6">About SkillSwap</h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Empowering communities through skill sharing and collaborative learning
                    </p>
                </div>

                {/* Mission & Vision */}
                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    <div className="card bg-base-200 shadow-lg" data-aos="fade-right">
                        <div className="card-body">
                            <h2 className="card-title text-3xl mb-4">
                                <FaRocket className="text-primary" /> Our Mission
                            </h2>
                            <p className="text-lg">
                                To create a vibrant community where everyone can share their expertise and learn new skills,
                                fostering personal growth and meaningful connections through collaborative education.
                            </p>
                        </div>
                    </div>

                    <div className="card bg-base-200 shadow-lg" data-aos="fade-left">
                        <div className="card-body">
                            <h2 className="card-title text-3xl mb-4">
                                <FaGraduationCap className="text-primary" /> Our Vision
                            </h2>
                            <p className="text-lg">
                                To build a world where knowledge is freely exchanged, barriers to learning are removed,
                                and every individual has the opportunity to both teach and learn from their community.
                            </p>
                        </div>
                    </div>
                </div>

                {/* What We Offer */}
                <div className="mb-16">
                    <h2 className="text-4xl font-bold text-center mb-12" data-aos="fade-up">
                        What We Offer
                    </h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="card bg-base-200 shadow-lg" data-aos="zoom-in" data-aos-delay="100">
                            <div className="card-body text-center">
                                <div className="flex justify-center mb-4">
                                    <FaUsers className="text-6xl text-primary" />
                                </div>
                                <h3 className="card-title justify-center text-2xl mb-3">Community Driven</h3>
                                <p>
                                    Connect with passionate teachers and learners in your local area. Build lasting
                                    relationships while sharing knowledge.
                                </p>
                            </div>
                        </div>

                        <div className="card bg-base-200 shadow-lg" data-aos="zoom-in" data-aos-delay="200">
                            <div className="card-body text-center">
                                <div className="flex justify-center mb-4">
                                    <FaHandshake className="text-6xl text-primary" />
                                </div>
                                <h3 className="card-title justify-center text-2xl mb-3">Skill Exchange</h3>
                                <p>
                                    Trade your expertise for new knowledge. Learn guitar while teaching programming,
                                    or swap language lessons for cooking classes.
                                </p>
                            </div>
                        </div>

                        <div className="card bg-base-200 shadow-lg" data-aos="zoom-in" data-aos-delay="300">
                            <div className="card-body text-center">
                                <div className="flex justify-center mb-4">
                                    <FaGraduationCap className="text-6xl text-primary" />
                                </div>
                                <h3 className="card-title justify-center text-2xl mb-3">Flexible Learning</h3>
                                <p>
                                    Learn at your own pace with personalized one-on-one or small group sessions.
                                    Choose what, when, and how you want to learn.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Our Story */}
                <div className="bg-base-200 rounded-lg p-8 mb-16" data-aos="fade-up">
                    <h2 className="text-4xl font-bold text-center mb-8">Our Story</h2>
                    <div className="max-w-4xl mx-auto space-y-4 text-lg">
                        <p>
                            SkillSwap was born from a simple idea: everyone has something valuable to teach,
                            and everyone has something they want to learn. We noticed that traditional education
                            often creates barriers—high costs, rigid schedules, and limited access to expert instructors.
                        </p>
                        <p>
                            We envisioned a platform where neighbors could teach neighbors, where a retired chef
                            could share culinary secrets with aspiring cooks, where a college student could tutor
                            high schoolers while learning photography from a local artist.
                        </p>
                        <p>
                            Today, SkillSwap connects thousands of learners and teachers, creating a vibrant
                            ecosystem of knowledge exchange. Every day, our community members discover new passions,
                            develop professional skills, and form meaningful connections.
                        </p>
                    </div>
                </div>

                {/* Call to Action */}
                <div className="text-center" data-aos="zoom-in">
                    <h2 className="text-3xl font-bold mb-6">Join Our Community</h2>
                    <p className="text-xl text-gray-600 mb-8">
                        Start your learning journey today or share your expertise with others
                    </p>
                    <div className="flex gap-4 justify-center flex-wrap">
                        <a href="/all-skills" className="btn btn-primary btn-lg">
                            Browse Skills
                        </a>
                        <a href="/signup" className="btn btn-outline btn-lg">
                            Get Started
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
