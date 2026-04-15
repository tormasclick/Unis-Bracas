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

// Import images
import exportImage from '../assets/Agriculture_export_import_202604021255.jpeg';
import importImage from '../assets/Man_agriculture_export_202604021259.jpeg';

const HeroSlider = () => {
  const slides = [
    {
      id: 1,
      title: "Premium Agricultural Exports",
      subtitle: "Global Trade Excellence",
      description: "Exporting premium agricultural products worldwide with quality assurance and reliability",
      bgImage: exportImage,
    },
    {
      id: 2,
      title: "Quality Imports",
      subtitle: "Bringing The Best To You",
      description: "Importing high-quality products from trusted global partners to meet your needs",
      bgImage: importImage,
    }
  ];

  return (
    <div className="relative h-[70vh] md:h-[85vh] w-full overflow-hidden pt-16 md:pt-20">
      <Swiper
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        effect="fade"
        spaceBetween={0}
        slidesPerView={1}
        autoplay={{
          delay: 6000,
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
              <img 
                src={slide.bgImage} 
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover object-center"
                loading="eager"
              />
              {/* Multi-layer gradient overlay for elegance */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/50 to-black/45" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div 
                  initial={{ opacity: 0, y: 60 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                  className="text-center text-white px-4 md:px-6 max-w-6xl relative z-10"
                >
                  {/* Decorative line above subtitle */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="w-12 h-0.5 bg-gradient-to-r from-amber-600 to-amber-400 mx-auto mb-6"
                  />
                  
                  {/* Subtitle */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.4, type: "spring" }}
                  >
                    <p className="text-amber-400 text-sm md:text-base uppercase tracking-widest font-semibold">
                      {slide.subtitle}
                    </p>
                  </motion.div>
                  
                  {/* Main Title */}
                  <motion.h1 
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.5, ease: "easeOut" }}
                    className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif font-bold mb-6 leading-tight text-balance"
                  >
                    {slide.title}
                  </motion.h1>
                  
                  {/* Description */}
                  <motion.p 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                    className="text-base md:text-lg mb-12 text-gray-100 max-w-3xl mx-auto leading-relaxed font-light tracking-wide"
                  >
                    {slide.description}
                  </motion.p>
                  
                  {/* Decorative line below description */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                    className="w-16 h-0.5 bg-gradient-to-r from-amber-600 to-amber-400 mx-auto mb-12"
                  />
                  
                  {/* CTA Buttons */}
                  <motion.div 
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
                    className="flex gap-6 justify-center flex-wrap"
                  >
                    <motion.button 
                      whileHover={{ 
                        scale: 1.08,
                        boxShadow: "0 20px 40px rgba(217, 119, 6, 0.4)"
                      }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => window.location.href = "/exports"}
                      className="group bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-800 hover:to-amber-700 text-white px-9 py-4 rounded-full font-semibold transition-all duration-300 flex items-center gap-3 shadow-xl text-sm md:text-base tracking-wide"
                    >
                      <FontAwesomeIcon icon={faShippingFast} className="group-hover:rotate-12 transition-transform" />
                      Explore Exports
                      <motion.span
                        animate={{ x: [0, 6, 0] }}
                        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                      >
                        <FontAwesomeIcon icon={faArrowRight} />
                      </motion.span>
                    </motion.button>
                    
                    <motion.button 
                      whileHover={{ 
                        scale: 1.08,
                        backgroundColor: "rgba(217, 119, 6, 0.2)",
                        boxShadow: "0 20px 40px rgba(217, 119, 6, 0.3)"
                      }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => window.location.href = "/imports"}
                      className="group border-2 border-amber-400 hover:border-amber-300 text-white px-9 py-4 rounded-full font-semibold transition-all duration-300 flex items-center gap-3 backdrop-blur-sm text-sm md:text-base tracking-wide"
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
          background: rgba(0, 0, 0, 0.3) !important;
          width: 56px !important;
          height: 56px !important;
          border-radius: 50%;
          transition: all 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(4px);
        }
        .swiper-button-next:hover,
        .swiper-button-prev:hover {
          background: rgba(217, 119, 6, 0.7) !important;
          border-color: rgba(217, 119, 6, 0.9);
          transform: scale(1.15);
        }
        .swiper-pagination-bullet {
          background: white !important;
          opacity: 0.4;
          transition: all 0.3s ease;
          width: 8px !important;
          height: 8px !important;
        }
        .swiper-pagination-bullet-active {
          background: #d97706 !important;
          opacity: 1;
          width: 32px !important;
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
