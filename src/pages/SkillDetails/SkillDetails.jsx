import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";
import { FaStar, FaUser, FaTag, FaDollarSign, FaClock, FaEnvelope } from "react-icons/fa";

const SkillDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [skill, setSkill] = useState(null);
  const [formData, setFormData] = useState({
    name: user?.displayName || "",
    email: user?.email || "",
  });

  useEffect(() => {
    fetch("/skills.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((item) => item.skillId === parseInt(id));
        setSkill(found);
      })
      .catch((err) => console.error(err));
  }, [id]);

  if (!skill)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );

  const handleBook = (e) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please login to book a session");
      return;
    }
    toast.success("Session booked successfully!");
    setFormData({ name: "", email: "" });
  };

  return (
    <div className="min-h-screen bg-base-100">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Breadcrumb */}
        <div className="text-sm breadcrumbs mb-6">
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/all-skills">All Skills</Link></li>
            <li>{skill.skillName}</li>
          </ul>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hero Image */}
            <div className="rounded-lg overflow-hidden shadow-lg" data-aos="fade-up">
              <img
                src={skill.image}
                alt={skill.skillName}
                className="w-full h-96 object-cover"
              />
            </div>

            {/* Skill Information */}
            <div className="card bg-base-200 shadow-lg" data-aos="fade-up" data-aos-delay="100">
              <div className="card-body">
                <h1 className="text-4xl font-bold mb-4">{skill.skillName}</h1>

                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="badge badge-primary badge-lg gap-2">
                    <FaTag /> {skill.category}
                  </div>
                  <div className="badge badge-secondary badge-lg gap-2">
                    <FaStar className="text-yellow-400" /> {skill.rating}
                  </div>
                </div>

                <div className="divider"></div>

                <h2 className="text-2xl font-semibold mb-3">About This Skill</h2>
                <p className="text-lg leading-relaxed text-gray-700 mb-6">
                  {skill.description}
                </p>

                <div className="divider"></div>

                <h2 className="text-2xl font-semibold mb-4">Skill Details</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-4 bg-base-100 rounded-lg">
                    <FaUser className="text-2xl text-primary" />
                    <div>
                      <p className="text-sm text-gray-600">Instructor</p>
                      <p className="font-semibold">{skill.providerName}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-base-100 rounded-lg">
                    <FaEnvelope className="text-2xl text-primary" />
                    <div>
                      <p className="text-sm text-gray-600">Contact</p>
                      <p className="font-semibold">{skill.providerEmail}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-base-100 rounded-lg">
                    <FaClock className="text-2xl text-primary" />
                    <div>
                      <p className="text-sm text-gray-600">Slots Available</p>
                      <p className="font-semibold">{skill.slotsAvailable} sessions</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-base-100 rounded-lg">
                    <FaDollarSign className="text-2xl text-primary" />
                    <div>
                      <p className="text-sm text-gray-600">Price per Session</p>
                      <p className="font-semibold">${skill.price}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - Booking Form */}
          <div className="lg:col-span-1">
            <div className="card bg-base-200 shadow-lg sticky top-24" data-aos="fade-left">
              <div className="card-body">
                <h3 className="text-2xl font-bold text-center mb-2">
                  Book Your Session
                </h3>
                <p className="text-center text-gray-600 mb-6">
                  Start learning today!
                </p>

                <div className="bg-primary text-primary-content p-4 rounded-lg text-center mb-6">
                  <p className="text-sm">Price per session</p>
                  <p className="text-4xl font-bold">${skill.price}</p>
                </div>

                <form onSubmit={handleBook} className="space-y-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Your Name</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your name"
                      className="input input-bordered w-full"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">Your Email</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      className="input input-bordered w-full"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-primary w-full">
                    Book Session Now
                  </button>
                </form>

                <div className="divider">OR</div>

                <div className="space-y-2">
                  <Link to="/all-skills" className="btn btn-outline w-full">
                    Browse More Skills
                  </Link>
                  <Link to="/" className="btn btn-ghost w-full">
                    Back to Home
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillDetails;