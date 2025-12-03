import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home/Home";
import SkillDetails from "../pages/SkillDetails/SkillDetails";
import Login from "../pages/Auth/Login";
import Signup from "../pages/Auth/Signup";
import MyProfile from "../pages/Profile/MyProfile";
import NotFound from "../pages/NotFound";
import ProtectedRoute from "../components/ProtectedRoute";
import ForgotPassword from "../pages/Auth/ForgotPassword";
import UpdateProfile from "../pages/Profile/UpdateProfile";
import AllSkills from "../pages/AllSkills/AllSkills";
import About from "../pages/About/About";
import Contact from "../pages/Contact/Contact";
import Support from "../pages/Support/Support";

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            { index: true, element: <Home /> },
            { path: "all-skills", element: <AllSkills /> },
            { path: "about", element: <About /> },
            { path: "contact", element: <Contact /> },
            { path: "support", element: <Support /> },
            {
                path: "skills/:id",
                element: (
                    <ProtectedRoute>
                        <SkillDetails />
                    </ProtectedRoute>
                ),
            },
            {
                path: "profile",
                element: (
                    <ProtectedRoute>
                        <MyProfile />
                    </ProtectedRoute>
                ),
            },
            {
                path: "update-profile",
                element: (
                    <ProtectedRoute>
                        <UpdateProfile />
                    </ProtectedRoute>
                ),
            },

        ],
    },
    { path: "login", element: <Login /> },
    { path: "signup", element: <Signup /> },
    { path: "forgot-password", element: <ForgotPassword /> },
    { path: "*", element: <NotFound /> },
]);

export default router;