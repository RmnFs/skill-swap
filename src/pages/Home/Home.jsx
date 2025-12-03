import HeroSection from "./HeroSection";
import PopularSkills from "./PopularSkills";
import TopProviders from "./TopProviders";
import HowItWorks from "./HowItWorks";
import WhyChooseUs from "./WhyChooseUs";
import Testimonials from "./Testimonials";
import Newsletter from "./Newsletter";

const Home = () => {
  return (
    <div className="space-y-20">
      <HeroSection />
      <PopularSkills />
      <HowItWorks />
      <WhyChooseUs />
      <TopProviders />
      <Testimonials />
      <Newsletter />
    </div>
  );
};

export default Home;