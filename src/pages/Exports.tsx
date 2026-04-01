import { ShoppingCart, Globe } from "lucide-react";
import Layout from "@/components/Layout";
import heroBg from "@/assets/hero-bg.jpg";
import coffee from "@/assets/coffee.jpg";
import avocados from "@/assets/avocados.jpg";
import honey from "@/assets/honey.jpg";
import cashews from "@/assets/cashews.jpg";
import mangoPulp from "@/assets/mango-pulp.jpg";
import pineapples from "@/assets/pineapples.jpg";
import carcassMeat from "@/assets/carcass-meat.jpg";

const certifications = [
  { title: "GAP Certified", desc: "Good Agricultural Practices" },
  { title: "ISO 22000", desc: "Food Safety Management" },
  { title: "HACCP", desc: "Hazard Analysis Critical Control" },
];

const exportProducts = [
  { name: "Coffee (Arabica & Robusta)", desc: "East Africa has exquisite coffee, offering a variety of flavors and distinct taste profiles", img: coffee, features: ["Kenya (Arabica): Medium-to-full body with dazzling acidity, black currant notes", "Uganda (Robusta): Strong and full-bodied, fifth-largest Robusta producer", "Tanzania (Arabica & Robusta): Bold flavors and rich aroma"], markets: "Middle East, Europe & Asia" },
  { name: "Avocado (Hass & Fuerte)", desc: "The Hass avocado from Kenya and Tanzania is a prized variety in the global avocado market", img: avocados, features: ["Tanzania (Hass & Fuerte): Markets India & China, 18,000 tons projected in 2023", "Kenya (Hass & Fuerte): Europe, Middle East, Asia & China", "Harvest Season: March through November"], markets: "Europe, Middle East, Asia, China, India" },
  { name: "Honey (West Pokot Region)", desc: "Producing honey that is as unique as it is flavorful", img: honey, features: ["100% natural quality from remote areas", "Free from industrial pollutants", "Diverse flora with Acacia spp. predominant"], markets: "Middle East & Far Asia" },
  { name: "Cashew Nuts", desc: "Premium quality and rich flavor from Tanzania", img: cashews, features: ["Sought after for superior quality", "Fetch higher prices in world markets", "Compared to other African countries"], markets: "Middle East, Europe, India & China" },
  { name: "Mango Pulp & Passion Pulp", desc: "Leading producer and exporter of high-quality pulp", img: mangoPulp, features: ["Mango varieties: Apple mangoes (sweetest) and Kent (Tangy and delicious)", "Top-quality Pineapples pulp from rich belts", "Packing: 215 kg Bag-In-Drum and 20/1095 kg Bag-in-Box"], markets: "Europe & Middle East" },
  { name: "Pineapples", desc: "Two varieties predominantly available: Sweet cayenne and MD2", img: pineapples, features: ["MD2: Enhanced version with rich golden yellow skin when ripe", "Fresh and premium quality"], markets: "Global Markets" },
  { name: "Carcass Meat", desc: "Premium goat and sheep meat from Kenya, Uganda & Tanzania", img: carcassMeat, features: ["Lean, flavorful profile", "Rich, gamey taste from traditional grazing", "Soft texture with special taste"], markets: "Middle East" },
];

const Exports = () => (
  <Layout>
    {/* Hero */}
    <section className="relative h-48 md:h-64 flex items-center justify-center">
      <img src={heroBg} alt="Exports" className="absolute inset-0 w-full h-full object-cover" width={1920} height={800} />
      <div className="absolute inset-0 bg-foreground/60" />
      <div className="relative z-10 text-center text-primary-foreground">
        <Globe className="h-10 w-10 mx-auto mb-2 opacity-80" />
        <h1 className="text-3xl md:text-5xl font-bold">Our Export Products</h1>
        <p className="mt-2 opacity-90">Premium Quality Agricultural Products from East Africa to Global Markets</p>
      </div>
    </section>

    {/* Intro */}
    <section className="py-12 text-center max-w-3xl mx-auto px-4">
      <h2 className="text-2xl font-bold mb-4">Delivering Excellence Worldwide</h2>
      <p className="text-muted-foreground">
        We specialize in exporting top-quality agricultural products from Kenya, Tanzania, Uganda, Rwanda, and
        Burundi to markets across Europe, Middle East, Asia, China, and India. Our commitment to quality,
        sustainability, and reliability makes us a trusted partner in international trade.
      </p>
      <div className="grid grid-cols-3 gap-4 mt-8">
        {certifications.map((c) => (
          <div key={c.title} className="border border-border rounded-xl p-4">
            <div className="text-primary font-bold text-sm">{c.title}</div>
            <div className="text-xs text-muted-foreground mt-1">{c.desc}</div>
          </div>
        ))}
      </div>
    </section>

    {/* Products */}
    <section className="max-w-7xl mx-auto px-4 pb-16">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {exportProducts.map((product) => (
          <div key={product.name} className="bg-background border border-border rounded-2xl overflow-hidden shadow-sm">
            <div className="relative">
              <img src={product.img} alt={product.name} className="w-full h-48 object-cover" loading="lazy" />
              <span className="absolute top-3 right-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                Export
              </span>
            </div>
            <div className="p-5">
              <h3 className="font-bold text-lg">{product.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{product.desc}</p>
              <h5 className="text-primary font-semibold text-sm mt-3">Key Features:</h5>
              <ul className="text-xs text-muted-foreground space-y-1 mt-1">
                {product.features.map((f) => (
                  <li key={f}>• {f}</li>
                ))}
              </ul>
              <p className="text-xs text-muted-foreground mt-3">
                <span className="font-semibold">Target Markets:</span> {product.markets}
              </p>
              <button className="w-full mt-4 bg-primary text-primary-foreground py-2.5 rounded-full font-medium flex items-center justify-center gap-2 hover:opacity-90 transition text-sm">
                <ShoppingCart className="h-4 w-4" /> Request Quote
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* CTA */}
    <section className="bg-foreground/90 py-16 text-center text-primary-foreground">
      <h2 className="text-3xl font-bold">Ready to Export?</h2>
      <p className="mt-3 opacity-90">Contact us today to discuss your export requirements and get started</p>
      <button className="mt-6 border-2 border-primary text-primary px-8 py-3 rounded-full font-medium hover:bg-primary hover:text-primary-foreground transition">
        Get In Touch
      </button>
    </section>
  </Layout>
);

export default Exports;
