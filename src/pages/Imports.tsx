import { useState } from "react";
import heroBg from "@/assets/hero-bg.jpg";
import apples from "@/assets/apples.jpg";
import oranges from "@/assets/oranges.jpg";
import grapes from "@/assets/grapes.jpg";
import kiwi from "@/assets/kiwi.jpg";
import InquiryModal from "@/components/InquiryModal";

const importProducts = [
  { name: "Apples", img: apples, desc: "Best Apples in the market from South Africa and Turkey", origin: "South Africa & Turkey", varieties: ["Golden Delicious", "Royal Gala", "Braeburn", "Granny Smith"], season: "Year-round" },
  { name: "Oranges", img: oranges, desc: "Quality Oranges from South Africa and Egypt", origin: "South Africa & Egypt", varieties: ["Valencia", "Navel", "Blood Orange"], season: "March - October" },
  { name: "Grapes", img: grapes, desc: "Sumptuous grapes from South Africa, Egypt, and Lebanon", origin: "South Africa, Egypt & Lebanon", varieties: ["Red Globe", "Crimson", "Thompson Seedless"], season: "November - April" },
  { name: "Kiwi", img: kiwi, desc: "Quality Kiwi fruits from New Zealand and Chile", origin: "New Zealand & Chile", varieties: ["Hayward", "Gold Kiwi"], season: "April - September" },
];

const Imports = () => {
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [showInquiry, setShowInquiry] = useState(false);

  const handleInquiry = (productName: string) => {
    setSelectedProduct(productName);
    setShowInquiry(true);
  };

  return (
    <div className="min-h-screen">
      <section className="relative h-[400px] flex items-center justify-center">
        <img src={heroBg} alt="Imports" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Imports</h1>
          <p className="text-lg max-w-2xl mx-auto px-4">Premium fruits sourced from trusted global suppliers</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {importProducts.map((product, index) => (
              <div key={index} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all">
                <img src={product.img} alt={product.name} className="w-full h-56 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-3">{product.desc}</p>
                  <p className="text-xs text-[#e69c34] font-semibold mb-1">Origin: {product.origin}</p>
                  <p className="text-xs text-gray-500 mb-3">Season: {product.season}</p>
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

export default Imports;
