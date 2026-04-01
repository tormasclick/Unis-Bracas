import { ShoppingCart, Recycle, Store, Hotel, UtensilsCrossed, Package } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import heroBg from "@/assets/hero-bg.jpg";
import apples from "@/assets/apples.jpg";
import oranges from "@/assets/oranges.jpg";
import grapes from "@/assets/grapes.jpg";
import kiwi from "@/assets/kiwi.jpg";

const badges = [
  { title: "Cold Chain", desc: "Temperature-controlled logistics" },
  { title: "Quality Assured", desc: "100% fresh guarantee" },
  { title: "Fast Delivery", desc: "Quick distribution network" },
];

const importProducts = [
  { name: "Apples", desc: "Best Apples in the market from South Africa and Turkey", img: apples, features: ["Varieties: Golden Delicious, Royal Gala, Braeburn, Granny Smith", "Export varieties: Cripp's Pink, Pink Lady®, Fuji, Topred", "Sourced from trusted suppliers"], origin: "South Africa & Turkey", markets: "Kenya, Uganda, Tanzania, Rwanda" },
  { name: "Oranges", desc: "Quality Oranges from South Africa and Egypt", img: oranges, features: ["Fresh citrus fruits", "Year-round availability through seasonal contracts", "Direct from trusted suppliers"], origin: "South Africa & Egypt", markets: "East African Markets" },
  { name: "Grapes", desc: "Sumptuous grapes from South Africa, Egypt, and Lebanon", img: grapes, features: ["Premium quality", "Multiple varieties available", "Cold-chain distribution system"], origin: "South Africa, Egypt & Lebanon", markets: "Supermarkets, Hotels, Retailers" },
  { name: "Kiwi", desc: "Quality Kiwi fruits from New Zealand and Chile", img: kiwi, features: ["Fresh and premium quality", "Seasonal availability", "Trusted international suppliers"], origin: "New Zealand & Chile", markets: "East African Markets" },
];

const distribution = [
  { icon: Store, title: "Supermarkets", desc: "Major retail chains" },
  { icon: Hotel, title: "Hotels", desc: "Premium hospitality" },
  { icon: UtensilsCrossed, title: "Restaurants", desc: "Fine dining establishments" },
  { icon: Package, title: "Wholesalers", desc: "Bulk distribution" },
];

const Imports = () => (
  <Layout>
    {/* Hero */}
    <section className="relative h-48 md:h-64 flex items-center justify-center">
      <img src={heroBg} alt="Imports" className="absolute inset-0 w-full h-full object-cover" width={1920} height={800} />
      <div className="absolute inset-0 bg-foreground/60" />
      <div className="relative z-10 text-center text-primary-foreground">
        <Recycle className="h-10 w-10 mx-auto mb-2 opacity-80" />
        <h1 className="text-3xl md:text-5xl font-bold">Our Import Products</h1>
        <p className="mt-2 opacity-90">Premium Quality Fruits from Global Suppliers to East African Markets</p>
      </div>
    </section>

    {/* Intro */}
    <section className="py-12 text-center max-w-3xl mx-auto px-4">
      <h2 className="text-2xl font-bold mb-4">Bringing Global Quality to Your Doorstep</h2>
      <p className="text-muted-foreground">
        We import premium quality fruits from trusted suppliers around the world to serve the East African market.
        Our extensive network includes suppliers from South Africa, Turkey, Egypt, Lebanon, New Zealand, and
        Chile, ensuring year-round availability of fresh, high-quality produce.
      </p>
      <div className="grid grid-cols-3 gap-4 mt-8">
        {badges.map((b) => (
          <div key={b.title} className="border border-border rounded-xl p-4">
            <div className="text-primary font-bold text-sm">{b.title}</div>
            <div className="text-xs text-muted-foreground mt-1">{b.desc}</div>
          </div>
        ))}
      </div>
    </section>

    {/* Products */}
    <section className="max-w-7xl mx-auto px-4 pb-16">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {importProducts.map((product) => (
          <div key={product.name} className="bg-background border border-border rounded-2xl overflow-hidden shadow-sm">
            <div className="relative">
              <img src={product.img} alt={product.name} className="w-full h-44 object-cover" loading="lazy" />
              <span className="absolute top-3 right-3 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-medium">
                Import
              </span>
            </div>
            <div className="p-5">
              <h3 className="font-bold text-lg">{product.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{product.desc}</p>
              <h5 className="text-primary font-semibold text-sm mt-3">Features:</h5>
              <ul className="text-xs text-muted-foreground space-y-1 mt-1">
                {product.features.map((f) => (
                  <li key={f}>• {f}</li>
                ))}
              </ul>
              <p className="text-xs text-muted-foreground mt-2">
                <span className="font-semibold">Origin:</span> {product.origin}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="font-semibold">Markets:</span> {product.markets}
              </p>
              <button className="w-full mt-4 bg-primary text-primary-foreground py-2.5 rounded-full font-medium flex items-center justify-center gap-2 hover:opacity-90 transition text-sm">
                <ShoppingCart className="h-4 w-4" /> Shop Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Distribution Network */}
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-12">Our Distribution Network</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {distribution.map((d) => (
            <div key={d.title} className="text-center">
              <div className="w-16 h-16 bg-secondary rounded-xl flex items-center justify-center mx-auto mb-3">
                <d.icon className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-bold">{d.title}</h4>
              <p className="text-sm text-muted-foreground">{d.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="bg-foreground/90 py-16 text-center text-primary-foreground">
      <h2 className="text-3xl font-bold">Interested in Our Imports?</h2>
      <p className="mt-3 opacity-90">Contact us to become a distribution partner or place bulk orders</p>
      <div className="flex justify-center gap-4 mt-6">
        <Link to="/contact" className="border-2 border-primary text-primary px-8 py-3 rounded-full font-medium hover:bg-primary hover:text-primary-foreground transition">
          Contact Us
        </Link>
        <Link to="/shop" className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-medium hover:opacity-90 transition">
          Visit Our Shop
        </Link>
      </div>
    </section>
  </Layout>
);

export default Imports;
