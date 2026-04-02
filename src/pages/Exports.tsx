import { useState } from "react";
import heroBg from "@/assets/hero-bg.jpg";
import coffee from "@/assets/coffee.jpg";
import avocados from "@/assets/avocados.jpg";
import honey from "@/assets/honey.jpg";
import cashews from "@/assets/cashews.jpg";
import mangoPulp from "@/assets/mango-pulp.jpg";
import pineapples from "@/assets/pineapples.jpg";
import carcassMeat from "@/assets/carcass-meat.jpg";
import InquiryModal from "@/components/InquiryModal";

const exportProducts = [
  { name: "Coffee (Arabica & Robusta)", img: coffee, desc: "East Africa has exquisite coffee, offering a variety of flavors and distinct taste profiles", origin: "Kenya, Uganda, Tanzania", features: ["Kenya Arabica: Medium-to-full body with dazzling acidity", "Uganda Robusta: Strong and full-bodied", "Tanzania: Bold flavors and rich aroma"] },
  { name: "Avocado (Hass & Fuerte)", img: avocados, desc: "The Hass avocado from Kenya and Tanzania is a prized variety in the global avocado market", origin: "Kenya & Tanzania", features: ["Harvest Season: March through November", "Markets: Europe, Middle East, Asia, China, India", "Premium quality for export"] },
  { name: "Honey (West Pokot Region)", img: honey, desc: "Producing honey that is as unique as it is flavorful", origin: "Kenya", features: ["100% natural quality from remote areas", "Free from industrial pollutants", "Diverse flora with Acacia spp. predominant"] },
  { name: "Cashew Nuts", img: cashews, desc: "Premium quality and rich flavor from Tanzania", origin: "Tanzania", features: ["Sought after for superior quality", "Fetch higher prices in world markets", "Compared to other African countries"] },
  { name: "Mango Pulp & Passion Pulp", img: mangoPulp, desc: "Leading producer and exporter of high-quality pulp", origin: "Kenya", features: ["Mango varieties: Apple mangoes and Kent", "Top-quality Pineapples pulp", "Packing: 215 kg Bag-In-Drum"] },
  { name: "Pineapples", img: pineapples, desc: "Two varieties predominantly available: Sweet cayenne and MD2", origin: "Kenya", features: ["MD2: Enhanced version with rich golden yellow skin", "Fresh and premium quality", "Global market demand"] },
  { name: "Carcass Meat", img: carcassMeat, desc: "Premium goat and sheep meat from East Africa", origin: "Kenya, Uganda & Tanzania", features: ["Lean, flavorful profile", "Rich, gamey taste from traditional grazing", "Soft texture with special taste"] },
];

const Exports = () => {
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [showInquiry, setShowInquiry] = useState(false);

  const handleInquiry = (productName: string) => {
    setSelectedProduct(productName);
    setShowInquiry(true);
  };

  return (
    <div className="min-h-screen">
      <section className="relative h-[400px] flex items-center justify-center">
        <img src={heroBg} alt="Exports" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Exports</h1>
          <p className="text-lg max-w-2xl mx-auto px-4">Premium agricultural products from Kenya & East Africa</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {exportProducts.map((product, index) => (
              <div key={index} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all">
                <img src={product.img} alt={product.name} className="w-full h-56 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-3">{product.desc}</p>
                  <p className="text-xs text-[#e69c34] font-semibold mb-3">Origin: {product.origin}</p>
                  <button onClick={() => handleInquiry(product.name)} className="w-full bg-[#e69c34] hover:bg-[#d48a24] text-white py-2 rounded-full transition-colors">Inquire Now</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <InquiryModal isOpen={showInquiry} onClose={() => setShowInquiry(false)} productName={selectedProduct || ""} />
    </div>
  );
};

export default Exports;
