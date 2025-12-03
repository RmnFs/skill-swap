import { Link } from "react-router";
import { useAuth } from "../../context/AuthContext";

const MyProfile = () => {
  const { user } = useAuth();

  return (
    <section className="flex flex-col items-center justify-center min-h-[70vh] px-4">
      <div className="card bg-base-100 shadow-lg p-8 max-w-md w-full text-center">
        <div className="avatar mb-4 mx-auto">
          <div className="w-24 rounded-full ring ring-primary ring-offset-base-100">
            {user?.photoURL ? (
              <img src={user.photoURL} alt="User" />
            ) : (
              <img
                src="/default.png"
                alt="Default Avatar"
              />
            )}
          </div>
        </div>

        <h2 className="text-2xl font-bold">{user?.displayName || "Anonymous"}</h2>
        <p className="text-base-600 mb-4">{user?.email}</p>

        <div className="flex justify-center gap-3">
          <Link to="/update-profile" className="btn btn-outline btn-sm">
            Update Profile
          </Link>
          <Link to="/" className="btn btn-primary btn-sm">
            Back Home
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MyProfile;