import { useState } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";
import coffee from "@/assets/coffee.jpg";
import avocados from "@/assets/avocados.jpg";
import honey from "@/assets/honey.jpg";
import cashews from "@/assets/cashews.jpg";
import pineapples from "@/assets/pineapples.jpg";
import mangoPulp from "@/assets/mango-pulp.jpg";
import apples from "@/assets/apples.jpg";
import oranges from "@/assets/oranges.jpg";
import grapes from "@/assets/grapes.jpg";
import kiwi from "@/assets/kiwi.jpg";

const galleryImages = [
  { src: coffee, title: "Premium Coffee", category: "Exports" },
  { src: avocados, title: "Fresh Avocados", category: "Exports" },
  { src: honey, title: "Organic Honey", category: "Exports" },
  { src: cashews, title: "Cashew Nuts", category: "Exports" },
  { src: pineapples, title: "Sweet Pineapples", category: "Exports" },
  { src: mangoPulp, title: "Mango Pulp", category: "Exports" },
  { src: apples, title: "Fresh Apples", category: "Imports" },
  { src: oranges, title: "Juicy Oranges", category: "Imports" },
  { src: grapes, title: "Premium Grapes", category: "Imports" },
  { src: kiwi, title: "Kiwi Fruit", category: "Imports" },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [filter, setFilter] = useState("All");

  const filteredImages = filter === "All" ? galleryImages : galleryImages.filter(img => img.category === filter);

  return (
    <div className="min-h-screen">
      <section className="relative h-[400px] flex items-center justify-center">
        <img src={heroBg} alt="Gallery" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Gallery</h1>
          <p className="text-lg max-w-2xl mx-auto px-4">Explore our premium agricultural products</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex justify-center gap-4 mb-8">
          {["All", "Exports", "Imports"].map(cat => (<button key={cat} onClick={() => setFilter(cat)} className={`px-6 py-2 rounded-full font-medium transition-colors ${filter === cat ? "bg-[#e69c34] text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>{cat}</button>))}
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredImages.map((image, index) => (
            <motion.div key={index} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, delay: index * 0.05 }} whileHover={{ scale: 1.05 }} onClick={() => setSelectedImage(index)} className="cursor-pointer overflow-hidden rounded-xl shadow-lg">
              <img src={image.src} alt={image.title} className="w-full h-64 object-cover hover:scale-110 transition-transform duration-300" />
              <div className="p-4 bg-white"><h3 className="font-semibold">{image.title}</h3><p className="text-sm text-gray-500">{image.category}</p></div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90" onClick={() => setSelectedImage(null)}>
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} className="relative max-w-4xl max-h-[90vh]">
              <img src={filteredImages[selectedImage].src} alt={filteredImages[selectedImage].title} className="w-full h-full object-contain" />
              <button onClick={() => setSelectedImage(null)} className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-2 hover:bg-black/70"><X className="h-6 w-6" /></button>
              <div className="absolute bottom-4 left-0 right-0 text-center text-white bg-black/50 py-2"><h3 className="font-semibold">{filteredImages[selectedImage].title}</h3><p>{filteredImages[selectedImage].category}</p></div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
