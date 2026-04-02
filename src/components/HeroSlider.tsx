import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faShippingFast, faBoxOpen } from '@fortawesome/free-solid-svg-icons';
import { motion } from 'framer-motion';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const HeroSlider = () => {
  const slides = [
    {
      id: 1,
      title: "Premium Agricultural Exports",
      subtitle: "Global Trade Excellence",
      description: "Exporting premium agricultural products worldwide with quality assurance and reliability",
      bgImage: "/src/assets/Agriculture_export_import_202604021255.jpeg",
    },
    {
      id: 2,
      title: "Quality Imports",
      subtitle: "Bringing The Best To You",
      description: "Importing high-quality products from trusted global partners to meet your needs",
      bgImage: "/src/assets/Man_agriculture_export_202604021259.jpeg",
    }
  ];

  return (
    <div className="relative h-[70vh] md:h-[80vh] w-full overflow-hidden">
      <Swiper
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        effect="fade"
        spaceBetween={0}
        slidesPerView={1}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        navigation={true}
        loop={true}
        className="h-full w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={slide.id}>
            <div className="relative h-full w-full">
              {/* Use img tag for better quality rendering */}
              <img 
                src={slide.bgImage} 
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover object-center"
                style={{ imageRendering: 'auto' }}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-black/60 to-black/40" />
              
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div 
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className="text-center text-white px-4 max-w-5xl relative z-10"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.6, delay: 0.2, type: "spring" }}
                  >
                    <p className="text-[#e69c34] text-lg md:text-xl uppercase tracking-wider mb-4 font-semibold">
                      {slide.subtitle}
                    </p>
                  </motion.div>
                  
                  <motion.h1 
                    initial={{ opacity: 0, x: -100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, type: "spring", stiffness: 100 }}
                    className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
                  >
                    {slide.title}
                  </motion.h1>
                  
                  <motion.p 
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="text-lg md:text-xl mb-10 text-gray-200 max-w-2xl mx-auto"
                  >
                    {slide.description}
                  </motion.p>
                  
                  <motion.div 
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="flex gap-4 justify-center flex-wrap"
                  >
                    {/* Export Button */}
                    <motion.button 
                      whileHover={{ scale: 1.1, boxShadow: "0 10px 30px rgba(230,156,52,0.4)" }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => window.location.href = "/exports"}
                      className="group bg-[#e69c34] hover:bg-[#d48a24] text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 shadow-lg"
                    >
                      <FontAwesomeIcon icon={faShippingFast} className="group-hover:rotate-12 transition-transform" />
                      Explore Exports
                      <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                      >
                        <FontAwesomeIcon icon={faArrowRight} />
                      </motion.span>
                    </motion.button>
                    
                    {/* Import Button */}
                    <motion.button 
                      whileHover={{ scale: 1.1, boxShadow: "0 10px 30px rgba(230,156,52,0.4)" }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => window.location.href = "/imports"}
                      className="group border-2 border-[#e69c34] hover:bg-[#e69c34] text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2"
                    >
                      <FontAwesomeIcon icon={faBoxOpen} className="group-hover:scale-110 transition-transform" />
                      Discover Imports
                    </motion.button>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      
      <style>{`
        .swiper-button-next,
        .swiper-button-prev {
          color: white !important;
          background: rgba(0,0,0,0.3);
          width: 50px !important;
          height: 50px !important;
          border-radius: 50%;
          transition: all 0.3s;
        }
        .swiper-button-next:hover,
        .swiper-button-prev:hover {
          background: rgba(230, 156, 52, 0.8) !important;
          transform: scale(1.1);
        }
        .swiper-pagination-bullet {
          background: white !important;
          opacity: 0.5;
          transition: all 0.3s;
        }
        .swiper-pagination-bullet-active {
          background: #e69c34 !important;
          opacity: 1;
          width: 30px !important;
          border-radius: 10px;
        }
        .swiper-button-next:after,
        .swiper-button-prev:after {
          font-size: 20px !important;
        }
      `}</style>
    </div>
  );
};

export default HeroSlider;
