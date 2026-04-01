import { ShoppingCart, Star, Truck, Sparkles, Zap } from "lucide-react";
import Layout from "@/components/Layout";
import heroBg from "@/assets/hero-bg.jpg";
import apples from "@/assets/apples.jpg";
import oranges from "@/assets/oranges.jpg";
import grapes from "@/assets/grapes.jpg";
import kiwi from "@/assets/kiwi.jpg";
import avocados from "@/assets/avocados.jpg";
import honey from "@/assets/honey.jpg";
import pineapples from "@/assets/pineapples.jpg";
import mango from "@/assets/mango.jpg";
import cashews from "@/assets/cashews.jpg";

interface ShopProduct {
  name: string;
  img: string;
  price: number;
  oldPrice?: number;
  rating: number;
  category: string;
  badge?: string;
}

const shopProducts: ShopProduct[] = [
  { name: "Fresh Apples (1kg)", img: apples, price: 350, oldPrice: 450, rating: 4.8, category: "Fruits", badge: "Best Seller" },
  { name: "Premium Oranges (1kg)", img: oranges, price: 280, oldPrice: 350, rating: 4.9, category: "Fruits", badge: "Fresh" },
  { name: "Seedless Grapes (500g)", img: grapes, price: 420, oldPrice: 500, rating: 4.7, category: "Fruits", badge: "Premium" },
  { name: "Fresh Kiwi Fruits (6pcs)", img: kiwi, price: 380, rating: 4.6, category: "Fruits" },
  { name: "Hass Avocado (4pcs)", img: avocados, price: 320, oldPrice: 400, rating: 4.9, category: "Vegetables", badge: "Organic" },
  { name: "Natural Honey (500g)", img: honey, price: 850, rating: 5, category: "Pantry", badge: "100% Pure" },
  { name: "Fresh Pineapple", img: pineapples, price: 200, oldPrice: 250, rating: 4.8, category: "Fruits", badge: "Sweet" },
  { name: "Tropical Mango (3pcs)", img: mango, price: 290, rating: 4.7, category: "Fruits", badge: "Juicy" },
  { name: "Premium Cashew Nuts (250g)", img: cashews, price: 680, oldPrice: 750, rating: 4.9, category: "Nuts", badge: "Premium" },
];

const perks = [
  { icon: Truck, title: "Free Delivery", desc: "On orders above KES 2,000" },
  { icon: Sparkles, title: "Fresh Guarantee", desc: "100% fresh produce or money back" },
  { icon: Zap, title: "Fast Delivery", desc: "Same-day delivery in Nairobi" },
];

const Shop = () => (
  <Layout>
    {/* Hero */}
    <section className="relative h-48 md:h-56 flex items-center justify-center">
      <img src={heroBg} alt="Shop" className="absolute inset-0 w-full h-full object-cover" width={1920} height={800} />
      <div className="absolute inset-0 bg-foreground/60" />
      <div className="relative z-10 text-center text-primary-foreground">
        <h1 className="text-3xl md:text-5xl font-bold">Shop Fresh Produce</h1>
        <p className="mt-2 opacity-90">Premium quality fruits delivered to your doorstep</p>
      </div>
    </section>

    {/* Products Grid */}
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {shopProducts.map((product) => (
          <div key={product.name} className="bg-background border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
            <div className="relative">
              <img src={product.img} alt={product.name} className="w-full h-52 object-cover" loading="lazy" />
              {product.badge && (
                <span className="absolute top-3 left-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                  {product.badge}
                </span>
              )}
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between text-sm text-muted-foreground mb-1">
                <span className="flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                  {product.rating}
                </span>
                <span>{product.category}</span>
              </div>
              <h3 className="font-bold">{product.name}</h3>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-lg font-bold text-primary">KES {product.price}</span>
                {product.oldPrice && (
                  <span className="text-sm text-muted-foreground line-through">KES {product.oldPrice}</span>
                )}
              </div>
              <button className="w-full mt-4 bg-primary text-primary-foreground py-2.5 rounded-full font-medium flex items-center justify-center gap-2 hover:opacity-90 transition text-sm">
                <ShoppingCart className="h-4 w-4" /> Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Perks */}
    <section className="border-t border-border py-12">
      <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-3 gap-8 text-center">
        {perks.map((p) => (
          <div key={p.title}>
            <p.icon className="h-8 w-8 text-primary mx-auto mb-3" />
            <h4 className="font-bold">{p.title}</h4>
            <p className="text-sm text-muted-foreground mt-1">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  </Layout>
);

export default Shop;
