import { Link } from "react-router-dom";
import { ArrowRight, Leaf, Handshake, Truck, Award, Globe, Package } from "lucide-react";
import Layout from "@/components/Layout";
import heroBg from "@/assets/hero-bg.jpg";
import welcomeFarm from "@/assets/welcome-farm.jpg";
import avocados from "@/assets/avocados.jpg";
import coffee from "@/assets/coffee.jpg";
import honey from "@/assets/honey.jpg";
import pineapples from "@/assets/pineapples.jpg";
import apples from "@/assets/apples.jpg";
import oranges from "@/assets/oranges.jpg";
import grapes from "@/assets/grapes.jpg";
import kiwi from "@/assets/kiwi.jpg";

const stats = [
  { value: "4+", label: "Years of Excellence" },
  { value: "50+", label: "Global Partners" },
  { value: "15+", label: "Premium Products" },
  { value: "100%", label: "Quality Guaranteed" },
];

const exportProducts = [
  { name: "Avocados", img: avocados },
  { name: "Coffee", img: coffee },
  { name: "Honey", img: honey },
  { name: "Pineapples", img: pineapples },
];

const importProducts = [
  { name: "Apples", img: apples },
  { name: "Oranges", img: oranges },
  { name: "Grapes", img: grapes },
  { name: "Kiwi", img: kiwi },
];

const whyChooseUs = [
  { icon: Leaf, title: "Sustainable Practices", desc: "Ethical sourcing and environmentally friendly operations" },
  { icon: Handshake, title: "Reliable Partnership", desc: "Long-term relationships built on trust and quality" },
  { icon: Truck, title: "Fast Logistics", desc: "Efficient cold-chain and global shipping solutions" },
  { icon: Award, title: "Premium Quality", desc: "GAP, HACCP, and ISO 22000 certified processes" },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-[500px] md:h-[600px] flex items-center">
        <img src={heroBg} alt="Agricultural fields" className="absolute inset-0 w-full h-full object-cover" width={1920} height={800} />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-primary-foreground">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-xl">
            Premium Agricultural Excellence
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-lg opacity-90">
            Delivering Quality from East Africa to the World
          </p>
          <div className="flex gap-4 mt-8">
            <Link to="/exports" className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium flex items-center gap-2 hover:opacity-90 transition">
              Exports <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/imports" className="bg-foreground/80 text-primary-foreground px-6 py-3 rounded-full font-medium hover:bg-foreground/90 transition">
              Imports
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-secondary py-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-3xl md:text-4xl font-bold text-primary">{s.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Welcome */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Welcome to Unis Bracas</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Your trusted source for premium agricultural exports. We specialize in delivering
              top-quality produce from Kenya & Tanzania /East Africa to global markets.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Founded in 2020, we have developed a reputation for high-quality products and
              excellent customer service. Our commitment to excellence, sustainability, and
              customer satisfaction sets us apart in the agricultural export industry.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 text-primary font-medium mt-6 hover:underline">
              Learn More <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img src={welcomeFarm} alt="Farm" className="w-full h-80 object-cover" loading="lazy" width={640} height={512} />
          </div>
        </div>
      </section>

      {/* Our Business */}
      <section className="py-16 bg-secondary/50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Business</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Exports Card */}
            <div className="bg-background rounded-2xl border border-border p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <Globe className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-bold">Exports</h3>
              </div>
              <p className="text-muted-foreground text-sm mb-6">
                High-quality agricultural products from Kenya & East Africa to global markets
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {exportProducts.map((p) => (
                  <div key={p.name} className="text-center">
                    <img src={p.img} alt={p.name} className="w-full h-24 object-cover rounded-lg" loading="lazy" />
                    <span className="text-sm mt-1 block">{p.name}</span>
                  </div>
                ))}
              </div>
              <Link to="/exports" className="block bg-primary text-primary-foreground text-center py-3 rounded-full font-medium hover:opacity-90 transition">
                View Export Products
              </Link>
            </div>

            {/* Imports Card */}
            <div className="bg-background rounded-2xl border border-border p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <Package className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-bold">Imports</h3>
              </div>
              <p className="text-muted-foreground text-sm mb-6">
                Premium fruits sourced from trusted global suppliers to East African markets
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {importProducts.map((p) => (
                  <div key={p.name} className="text-center">
                    <img src={p.img} alt={p.name} className="w-full h-24 object-cover rounded-lg" loading="lazy" />
                    <span className="text-sm mt-1 block">{p.name}</span>
                  </div>
                ))}
              </div>
              <Link to="/imports" className="block bg-primary text-primary-foreground text-center py-3 rounded-full font-medium hover:opacity-90 transition">
                View Import Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="bg-secondary rounded-2xl p-6 text-center">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-7 w-7 text-primary" />
                </div>
                <h4 className="font-bold text-sm mb-2">{item.title}</h4>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20">
        <img src={heroBg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-foreground/80" />
        <div className="relative z-10 text-center text-primary-foreground max-w-2xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to Start Your Export-Import Journey?</h2>
          <p className="mt-4 opacity-90">
            Let us be your partner in bringing the finest produce to your market
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-full font-medium mt-8 hover:opacity-90 transition">
            Get Started <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
