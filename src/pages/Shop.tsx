import { useState } from "react";
import { ShoppingCart, Plus, Minus } from "lucide-react";
import { motion } from "framer-motion";
import coffee from "@/assets/coffee.jpg";
import honey from "@/assets/honey.jpg";
import cashews from "@/assets/cashews.jpg";
import InquiryModal from "@/components/InquiryModal";

const shopProducts = [
  { name: "Premium Coffee", img: coffee, price: "$29.99", unit: "1 kg bag", desc: "100% Arabica beans from Kenya" },
  { name: "Organic Honey", img: honey, price: "$19.99", unit: "500g jar", desc: "Raw wildflower honey" },
  { name: "Cashew Nuts", img: cashews, price: "$24.99", unit: "1 kg pack", desc: "Premium grade cashews" },
];

const Shop = () => {
  const [cart, setCart] = useState<{[key: string]: number}>({});
  const [showInquiry, setShowInquiry] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState("");

  const addToCart = (productName: string) => {
    setCart(prev => ({ ...prev, [productName]: (prev[productName] || 0) + 1 }));
  };

  const removeFromCart = (productName: string) => {
    setCart(prev => {
      const newCart = { ...prev };
      if (newCart[productName] > 1) newCart[productName]--;
      else delete newCart[productName];
      return newCart;
    });
  };

  const handleCheckout = () => {
    setSelectedProduct(Object.keys(cart).join(", "));
    setShowInquiry(true);
  };

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);
  const totalPrice = Object.entries(cart).reduce((total, [name, qty]) => {
    const product = shopProducts.find(p => p.name === name);
    return total + (product ? parseFloat(product.price.replace("$", "")) * qty : 0);
  }, 0);

  return (
    <div className="min-h-screen">
      <section className="relative h-[500px] flex items-center justify-center">
        <img src={coffee} alt="Shop" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
        <div className="relative z-10 text-center text-white">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-5xl md:text-6xl font-bold mb-4">Our Shop</motion.h1>
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-xl max-w-2xl mx-auto px-4">Premium agricultural products for wholesale purchase</motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="grid md:grid-cols-2 gap-6">
              {shopProducts.map((product, index) => (
                <motion.div key={index} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.1 }} className="bg-white rounded-xl overflow-hidden shadow-lg">
                  <img src={product.img} alt={product.name} className="w-full h-56 object-cover" />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                    <p className="text-gray-600 text-sm mb-2">{product.desc}</p>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-2xl font-bold text-[#e69c34]">{product.price}</span>
                      <span className="text-sm text-gray-500">/{product.unit}</span>
                    </div>
                    <button onClick={() => addToCart(product.name)} className="w-full bg-[#e69c34] hover:bg-[#d48a24] text-white py-2 rounded-full transition-colors flex items-center justify-center gap-2">Add to Cart <ShoppingCart className="h-4 w-4" /></button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-6 h-fit sticky top-24 shadow-lg">
            <h3 className="text-xl font-bold mb-4">Your Cart ({totalItems} items)</h3>
            {Object.entries(cart).length === 0 ? (<p className="text-gray-500 text-center py-8">Your cart is empty</p>) : (
              <>
                {Object.entries(cart).map(([name, qty]) => {
                  const product = shopProducts.find(p => p.name === name);
                  return (<div key={name} className="flex justify-between items-center mb-3 pb-3 border-b"><div><p className="font-semibold">{name}</p><p className="text-sm text-gray-600">{product?.price}</p></div><div className="flex items-center gap-2"><button onClick={() => removeFromCart(name)} className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300"><Minus className="h-4 w-4" /></button><span>{qty}</span><button onClick={() => addToCart(name)} className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300"><Plus className="h-4 w-4" /></button></div></div>);
                })}
                <div className="mt-4 pt-4 border-t"><div className="flex justify-between mb-4"><span className="font-bold">Total:</span><span className="font-bold text-xl text-[#e69c34]">${totalPrice.toFixed(2)}</span></div><button onClick={handleCheckout} className="w-full bg-[#e69c34] hover:bg-[#d48a24] text-white py-3 rounded-full transition-colors">Proceed to Inquiry</button></div>
              </>
            )}
          </div>
        </div>
      </div>
      <InquiryModal isOpen={showInquiry} onClose={() => setShowInquiry(false)} productName={selectedProduct} />
    </div>
  );
};

export default Shop;
