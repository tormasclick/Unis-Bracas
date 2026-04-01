import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import heroBg from "@/assets/hero-bg.jpg";
import apples from "@/assets/apples.jpg";
import oranges from "@/assets/oranges.jpg";
import grapes from "@/assets/grapes.jpg";
import kiwi from "@/assets/kiwi.jpg";
import avocados from "@/assets/avocados.jpg";
import honey from "@/assets/honey.jpg";
import pineapples from "@/assets/pineapples.jpg";
import coffee from "@/assets/coffee.jpg";
import cashews from "@/assets/cashews.jpg";
import mangoPulp from "@/assets/mango-pulp.jpg";
import aboutHero from "@/assets/about-hero.jpg";
import welcomeFarm from "@/assets/welcome-farm.jpg";

const images = [
  { src: apples, alt: "Fresh apples", span: "row-span-1" },
  { src: avocados, alt: "Avocados", span: "row-span-1" },
  { src: pineapples, alt: "Pineapples", span: "row-span-2" },
  { src: honey, alt: "Honey varieties", span: "row-span-1" },
  { src: cashews, alt: "Cashew nuts", span: "row-span-1" },
  { src: oranges, alt: "Oranges", span: "row-span-1" },
  { src: coffee, alt: "Coffee beans", span: "row-span-1" },
  { src: grapes, alt: "Grapes", span: "row-span-1" },
  { src: welcomeFarm, alt: "Farm view", span: "row-span-1" },
  { src: mangoPulp, alt: "Mango pulp", span: "row-span-1" },
  { src: aboutHero, alt: "Shipping port", span: "row-span-1" },
  { src: kiwi, alt: "Kiwi fruits", span: "row-span-1" },
];

const Gallery = () => (
  <Layout>
    {/* Hero */}
    <section className="relative h-48 md:h-56 flex items-center justify-center">
      <img src={heroBg} alt="Gallery" className="absolute inset-0 w-full h-full object-cover" width={1920} height={800} />
      <div className="absolute inset-0 bg-foreground/60" />
      <div className="relative z-10 text-center text-primary-foreground">
        <h1 className="text-3xl md:text-5xl font-bold">Our Gallery</h1>
        <p className="mt-2 opacity-90">Experience the finest produce we offer</p>
      </div>
    </section>

    {/* Masonry Grid */}
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {images.map((img, i) => (
          <div key={i} className="break-inside-avoid rounded-xl overflow-hidden">
            <img
              src={img.src}
              alt={img.alt}
              className="w-full object-cover hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>

    {/* CTA */}
    <section className="bg-primary py-16 text-center text-primary-foreground">
      <h2 className="text-3xl font-bold">Ready to Work With Us?</h2>
      <p className="mt-3 opacity-90">Contact us today to discuss your requirements</p>
      <Link to="/contact" className="inline-block mt-6 border-2 border-primary-foreground text-primary-foreground px-8 py-3 rounded-full font-medium hover:bg-primary-foreground hover:text-primary transition">
        Get In Touch
      </Link>
    </section>
  </Layout>
);

export default Gallery;
