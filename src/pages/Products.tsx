import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import Layout from "@/components/Layout";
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
  { name: "Coffee (Arabica & Robusta)", desc: "East Africa has exquisite coffee, offering a variety of flavors and distinct taste profiles", img: coffee, type: "export", features: ["Kenya (Arabica): Medium-to-full body with dazzling acidity, black currant notes", "Uganda (Robusta): Strong and full-bodied, fifth-largest Robusta producer", "Tanzania (Arabica & Robusta): Bold flavors and rich aroma"], markets: "Middle East, Europe & Asia" },
  { name: "Avocado (Hass & Fuerte)", desc: "The Hass avocado from Kenya and Tanzania is a prized variety in the global avocado market", img: avocados, type: "export", features: ["Tanzania (Hass & Fuerte): Markets India & China, 18,000 tons projected in 2023", "Kenya (Hass & Fuerte): Europe, Middle East, Asia & China", "Harvest Season: March through November"], markets: "Europe, Middle East, Asia, China, India" },
  { name: "Honey (West Pokot Region)", desc: "Producing honey that is as unique as it is flavorful", img: honey, type: "export", features: ["100% natural quality from remote areas", "Free from industrial pollutants", "Diverse flora with Acacia spp. predominant"], markets: "Middle East & Far Asia" },
  { name: "Cashew Nuts", desc: "Premium quality and rich flavor from Tanzania", img: cashews, type: "export", features: ["Sought after for superior quality", "Fetch higher prices in world markets", "Compared to other African countries"], markets: "Middle East, Europe, India & China" },
  { name: "Mango Pulp & Passion Pulp", desc: "Leading producer and exporter of high-quality pulp packed in aseptic and organic fruit pulp products", img: mangoPulp, type: "export", features: ["Mango varieties: Apple mangoes (sweetest) and Kent (Tangy and delicious)", "Top-quality Pineapples pulp from rich belts", "Packing: 215 kg Bag-In-Drum and 20/1095 kg Bag-in-Box"], markets: "Europe & Middle East" },
  { name: "Pineapples", desc: "Two varieties predominantly available: Sweet cayenne and MD2", img: pineapples, type: "export", features: ["MD2: Enhanced version with rich golden yellow skin when ripe", "Fresh and premium quality"], markets: "Global Markets" },
  { name: "Carcass Meat", desc: "Premium goat and sheep meat from Kenya, Uganda & Tanzania", img: carcassMeat, type: "export", features: ["Lean, flavorful profile", "Rich, gamey taste from traditional grazing", "Soft texture with special taste"], markets: "Middle East" },
  { name: "Apples", desc: "Best Apples in the market from South Africa and Turkey", img: apples, type: "import", features: ["Varieties: Golden Delicious, Royal Gala, Braeburn, Granny Smith", "Export varieties: Cripp's Pink, Pink Lady®, Fuji, Topred", "Sourced from trusted suppliers"], markets: "Kenya, Uganda, Tanzania, Rwanda" },
  { name: "Oranges", desc: "Quality Oranges from South Africa and Egypt", img: oranges, type: "import", features: ["Fresh citrus fruits", "Year-round availability through seasonal contracts", "Direct from trusted suppliers"], markets: "East African Markets" },
  { name: "Grapes", desc: "Sumptuous grapes from South Africa, Egypt, and Lebanon", img: grapes, type: "import", features: ["Premium quality", "Multiple varieties available", "Cold-chain distribution system"], markets: "Supermarkets, Hotels, Retailers" },
  { name: "Kiwi", desc: "Quality Kiwi fruits from New Zealand and Chile", img: kiwi, type: "import", features: ["Fresh and premium quality", "Seasonal availability", "Trusted international suppliers"], markets: "East African Markets" },
];

const Products = () => {
  const [filter, setFilter] = useState<ProductType>("all");
  const filtered = filter === "all" ? products : products.filter((p) => p.type === filter);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-48 md:h-56 flex items-center justify-center">
        <img src={heroBg} alt="Products" className="absolute inset-0 w-full h-full object-cover" width={1920} height={800} />
        <div className="absolute inset-0 bg-foreground/60" />
        <div className="relative z-10 text-center text-primary-foreground">
          <h1 className="text-3xl md:text-5xl font-bold">Our Products</h1>
          <p className="mt-2 opacity-90">Premium Agricultural Import & Export Products</p>
        </div>
      </section>

      {/* Filter */}
      <div className="flex justify-center gap-3 py-8">
        {(["all", "export", "import"] as ProductType[]).map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition ${
              filter === t
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-foreground hover:bg-secondary/80"
            }`}
          >
            {t === "all" ? "All Products" : t === "export" ? "Exports" : "Imports"}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((product) => (
            <div key={product.name} className="bg-background border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
              <div className="relative">
                <img src={product.img} alt={product.name} className="w-full h-48 object-cover" loading="lazy" />
                <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium ${
                  product.type === "export"
                    ? "bg-primary text-primary-foreground"
                    : "bg-accent text-accent-foreground"
                }`}>
                  {product.type === "export" ? "Export" : "Import"}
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
                  <span className="font-semibold">Markets:</span> {product.markets}
                </p>
                <button className="w-full mt-4 bg-primary text-primary-foreground py-2.5 rounded-full font-medium flex items-center justify-center gap-2 hover:opacity-90 transition text-sm">
                  <ShoppingCart className="h-4 w-4" /> Place Order
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-foreground/90 py-16 text-center text-primary-foreground">
        <h2 className="text-3xl font-bold">Interested in Our Products?</h2>
        <p className="mt-3 opacity-90">Contact us today to discuss your requirements and get a customized quote</p>
        <button className="mt-6 border-2 border-primary text-primary px-8 py-3 rounded-full font-medium hover:bg-primary hover:text-primary-foreground transition">
          Contact Us Now
        </button>
      </section>
    </Layout>
  );
};

export default Products;
