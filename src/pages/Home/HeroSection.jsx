import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import { Link } from "react-router";
import { useAuth } from "../../context/AuthContext";

const HeroSection = () => {
  const { user } = useAuth();

  const slides = [
    {
      id: 1,
      image: "https://i.postimg.cc/NfwHK7Px/community.jpg",
      title: "Learn & Teach Locally",
      text: "Share your expertise and unlock new skills with neighbors right next door. Your community is your classroom.",
      // Using DaisyUI semantic colors for blobs (primary/secondary/accent)
      color: "bg-primary/20", 
    },
    {
      id: 2,
      image: "https://i.postimg.cc/gkPZxqB6/empower.jpg",
      title: "Community Driven Growth",
      text: "Connect with passionate teachers and eager learners in your area. Together we grow faster.",
      color: "bg-secondary/20",
    },
    {
      id: 3,
      image: "https://i.postimg.cc/mZ99Z6VP/english.jpg",
      title: "Empower Each Other",
      text: "SkillSwap helps you grow through real-world collaboration. Trade skills, not money.",
      color: "bg-accent/20",
    },
  ];

  return (
    // 1. FIXED: Removed manual colors. Used `bg-base-100` which automatically
    // becomes white in light mode and dark gray in dark mode.
    <section className="w-full relative bg-base-200 transition-colors duration-300">
      
      <div className="container mx-auto px-4 md:px-6 min-h-[70vh] flex items-center py-10">
        <Swiper
          modules={[Navigation, Pagination, Autoplay, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={700}
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          pagination={{ clickable: true, el: ".custom-pagination" }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop
          className="w-full"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                
                {/* Text Content */}
                <div className="space-y-6 order-2 lg:order-1 relative z-10">
                  <div className="space-y-4">
                   
                    
                    {/* Title: Use text-base-content (automatically readable text) */}
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-base-content leading-tight">
                      {slide.title}
                    </h1>
                    
                    {/* Text: Use text-base-content with opacity for gray text */}
                    <p className="text-lg text-base-content/70 leading-relaxed max-w-lg">
                      {slide.text}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 pt-2">
                    {/* Button: Use standard DaisyUI btn classes */}
                    <Link
                      to={user ? "/all-skills" : "/signup"}
                      className="btn btn-neutral px-8 py-4 h-auto text-lg rounded-xl shadow-lg hover:-translate-y-1 border-none"
                    >
                      {user ? "Browse Skills" : "Get Started"}
                    </Link>
                  </div>
                  
                  {/* Custom Controls */}
                  <div className="pt-6 flex items-center gap-4">
                    <button className="custom-prev btn btn-circle btn-outline border-base-300 hover:bg-base-200 hover:border-base-300 group">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-base-content/60 group-hover:text-base-content">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                        </svg>
                    </button>
                    <button className="custom-next btn btn-circle btn-outline border-base-300 hover:bg-base-200 hover:border-base-300 group">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-base-content/60 group-hover:text-base-content">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                        </svg>
                    </button>
                  </div>
                </div>

                {/* Image Content */}
                <div className="order-1 lg:order-2 relative flex justify-center lg:justify-end">
                    {/* Blob */}
                    <div className={`absolute top-0 right-0 lg:-mr-10 -mt-10 w-[500px] h-[500px] rounded-full filter blur-3xl opacity-30 animate-blob ${slide.color}`}></div>
                    
                    <div className="relative rounded-[2rem] overflow-hidden aspect-[4/3] w-full max-w-lg transform rotate-2 hover:rotate-0 transition-all duration-500 ease-in-out border border-base-200 bg-base-100">
                        <img 
                            src={slide.image} 
                            alt={slide.title}
                            className="w-full h-full object-cover transform scale-105 hover:scale-100 transition-transform duration-700"
                        />
                    </div>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style>{`
        @keyframes blob {
            0% { transform: translate(0px, 0px) scale(1); }
            33% { transform: translate(30px, -50px) scale(1.1); }
            66% { transform: translate(-20px, 20px) scale(0.9); }
            100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
            animation: blob 10s infinite;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;