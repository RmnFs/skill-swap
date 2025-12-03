import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../context/AuthContext";

const UpdateProfile = () => {
  const { user, updateUserProfile } = useAuth();
  const [name, setName] = useState(user?.displayName || "");
  const [photo, setPhoto] = useState(user?.photoURL || "");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      await updateUserProfile({ displayName: name, photoURL: photo });
      setMessage("Profile updated successfully!");
      setTimeout(() => navigate("/profile"), 800); // redirect smoothly
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="flex justify-center items-center min-h-[70vh] px-4">
      <div className="card bg-base-100 shadow-lg p-8 max-w-md w-full text-center">
        <h2 className="text-2xl font-bold mb-6">Update Profile</h2>

        <form onSubmit={handleUpdate} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="input input-bordered w-full"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Photo URL"
            className="input input-bordered w-full"
            value={photo}
            onChange={(e) => setPhoto(e.target.value)}
          />

          <button type="submit" className="btn btn-primary w-full">
            Save Changes
          </button>
        </form>

        {message && <p className="text-success mt-3 text-sm">{message}</p>}
        {error && <p className="text-error mt-3 text-sm">{error}</p>}
      </div>
    </section>
  );
};

export default UpdateProfile;