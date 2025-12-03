import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      {/* <p className="text-center text-xs text-gray-500">MainLayout loaded </p> */}
<main className="flex-grow bg-base-100"></main>
      <main className="flex-grow bg-base-100">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;