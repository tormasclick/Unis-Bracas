import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";
import coffee from "@/assets/coffee.jpg";
import avocados from "@/assets/avocados.jpg";
import honey from "@/assets/honey.jpg";
import cashews from "@/assets/cashews.jpg";
import mangoPulp from "@/assets/mango-pulp.jpg";
import pineapples from "@/assets/pineapples.jpg";
import carcassMeat from "@/assets/carcass-meat.jpg";
import apples from "@/assets/apples.jpg";
import oranges from "@/assets/oranges.jpg";
import grapes from "@/assets/grapes.jpg";
import kiwi from "@/assets/kiwi.jpg";
import InquiryModal from "@/components/InquiryModal";

type ProductType = "all" | "export" | "import";

interface Product {
  name: string;
  desc: string;
  img: string;
  type: "export" | "import";
  features: string[];
  markets: string;
}

const products: Product[] = [
  { name: "Coffee (Arabica & Robusta)", desc: "East Africa has exquisite coffee, offering a variety of flavors and distinct taste profiles", img: coffee, type: "export", features: ["Kenya (Arabica): Medium-to-full body with dazzling acidity", "Uganda (Robusta): Strong and full-bodied", "Tanzania (Arabica & Robusta): Bold flavors and rich aroma"], markets: "Middle East, Europe & Asia" },
  { name: "Avocado (Hass & Fuerte)", desc: "The Hass avocado from Kenya and Tanzania is a prized variety", img: avocados, type: "export", features: ["Tanzania & Kenya: Premium quality", "Harvest Season: March through November", "Markets: Europe, Middle East, Asia, China, India"], markets: "Europe, Middle East, Asia, China, India" },
  { name: "Honey (West Pokot Region)", desc: "Producing honey that is as unique as it is flavorful", img: honey, type: "export", features: ["100% natural quality", "Free from industrial pollutants", "Diverse flora with Acacia spp."], markets: "Middle East & Far Asia" },
  { name: "Cashew Nuts", desc: "Premium quality and rich flavor from Tanzania", img: cashews, type: "export", features: ["Sought after for superior quality", "Higher prices in world markets"], markets: "Middle East, Europe, India & China" },
  { name: "Mango Pulp & Passion Pulp", desc: "Leading producer of high-quality pulp", img: mangoPulp, type: "export", features: ["Apple mangoes and Kent varieties", "Top-quality Pineapples pulp", "Packing: 215 kg Bag-In-Drum"], markets: "Europe & Middle East" },
  { name: "Pineapples", desc: "Sweet cayenne and MD2 varieties", img: pineapples, type: "export", features: ["MD2: Enhanced version", "Fresh and premium quality"], markets: "Global Markets" },
  { name: "Carcass Meat", desc: "Premium goat and sheep meat", img: carcassMeat, type: "export", features: ["Lean, flavorful profile", "Rich, gamey taste", "Soft texture"], markets: "Middle East" },
  { name: "Apples", desc: "Best Apples from South Africa and Turkey", img: apples, type: "import", features: ["Golden Delicious, Royal Gala", "Braeburn, Granny Smith"], markets: "Kenya, Uganda, Tanzania, Rwanda" },
  { name: "Oranges", desc: "Quality Oranges from South Africa and Egypt", img: oranges, type: "import", features: ["Fresh citrus fruits", "Year-round availability"], markets: "East African Markets" },
  { name: "Grapes", desc: "Sumptuous grapes from South Africa, Egypt, Lebanon", img: grapes, type: "import", features: ["Premium quality", "Multiple varieties"], markets: "Supermarkets, Hotels, Retailers" },
  { name: "Kiwi", desc: "Quality Kiwi from New Zealand and Chile", img: kiwi, type: "import", features: ["Fresh and premium quality", "Seasonal availability"], markets: "East African Markets" },
];

const Products = () => {
  const [filter, setFilter] = useState<ProductType>("all");
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [showInquiry, setShowInquiry] = useState(false);
  
  const filtered = filter === "all" ? products : products.filter((p) => p.type === filter);

  const handleInquiry = (productName: string) => {
    setSelectedProduct(productName);
    setShowInquiry(true);
  };

  return (
    <div className="min-h-screen">
      <section className="relative h-[400px] flex items-center justify-center pt-16">
        <img src={heroBg} alt="Products" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Products</h1>
          <p className="text-lg max-w-2xl mx-auto px-4">Discover our range of premium agricultural products</p>
        </div>
      </section>

      <div className="sticky top-20 z-20 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-4 py-4">
            <button onClick={() => setFilter("all")} className={`px-6 py-2 rounded-full font-medium transition-colors ${filter === "all" ? "bg-[#e69c34] text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>All Products</button>
            <button onClick={() => setFilter("export")} className={`px-6 py-2 rounded-full font-medium transition-colors ${filter === "export" ? "bg-[#e69c34] text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>Exports</button>
            <button onClick={() => setFilter("import")} className={`px-6 py-2 rounded-full font-medium transition-colors ${filter === "import" ? "bg-[#e69c34] text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>Imports</button>
          </div>
        </div>
      </div>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((product, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.1 }} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all">
                <img src={product.img} alt={product.name} className="w-full h-56 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{product.desc}</p>
                  <div className="mb-4"><h4 className="font-semibold text-sm mb-2">Key Features:</h4><ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">{product.features.slice(0, 2).map((feature, i) => (<li key={i}>{feature}</li>))}</ul></div>
                  <div className="flex justify-between items-center"><span className="text-xs text-[#e69c34] font-semibold">{product.markets}</span><button onClick={() => handleInquiry(product.name)} className="bg-[#e69c34] hover:bg-[#d48a24] text-white px-4 py-2 rounded-full text-sm transition-colors flex items-center gap-2">Inquire <ShoppingCart className="h-4 w-4" /></button></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <InquiryModal isOpen={showInquiry} onClose={() => setShowInquiry(false)} productName={selectedProduct || ""} />
    </div>
  );
};

export default Products;
