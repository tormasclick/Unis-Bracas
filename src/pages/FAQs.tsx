import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import heroBg from "@/assets/hero-bg.jpg";

interface FAQ {
  question: string;
  answer: string;
}

interface FAQSection {
  title: string;
  faqs: FAQ[];
}

const faqSections: FAQSection[] = [
  {
    title: "General",
    faqs: [
      { question: "What products does Unis Bracas export?", answer: "We export premium agricultural products including avocados (Hass & Fuerte), coffee (Arabica & Robusta), honey, cashew nuts, mango pulp, passion pulp, pineapples, fresh herbs, and premium quality meat cuts from Kenya, Tanzania, Uganda, Rwanda, and Burundi." },
      { question: "What products does Unis Bracas import?", answer: "We import premium fruits including apples, oranges, grapes, and kiwi from trusted global suppliers in South Africa, Turkey, Egypt, Lebanon, New Zealand, and Chile." },
      { question: "Which markets do you serve?", answer: "We serve markets across Europe, Middle East, Asia, China, India, and East Africa. Our distribution network reaches supermarkets, hotels, restaurants, and wholesalers." },
    ],
  },
  {
    title: "Ordering & Shipping",
    faqs: [
      { question: "How do I place an order?", answer: "You can place an order through our online platform, contact our dedicated account managers directly, or reach out via email at info@unisbracas.com. We offer flexible order sizes including sample orders." },
      { question: "What are the shipping options?", answer: "We offer air freight (2-4 days) and sea freight (14-30 days). All shipments are temperature-controlled with full documentation support." },
      { question: "Can I order samples before placing a bulk order?", answer: "Yes, we offer sample orders so you can evaluate the quality of our products before committing to bulk purchases." },
      { question: "What are your payment terms?", answer: "We accept Letter of Credit (L/C) and Telegraphic Transfer (T/T). Flexible payment terms are available for established customers." },
    ],
  },
  {
    title: "Quality & Certifications",
    faqs: [
      { question: "What quality certifications do you have?", answer: "We hold GAP (Good Agricultural Practices), HACCP (Hazard Analysis Critical Control), and ISO 22000 (Food Safety Management) certifications." },
      { question: "How do you ensure product quality?", answer: "We conduct regular field inspections, maintain full traceability from farm to market, and follow strict quality control processes at every stage." },
      { question: "Do you offer organic products?", answer: "Yes, we support organic farming practices and can supply certified organic products upon request." },
    ],
  },
  {
    title: "Sustainability",
    faqs: [
      { question: "What sustainability practices do you follow?", answer: "We practice water conservation, eco-friendly packaging, integrated pest management, carbon footprint reduction, and support fair trade and community empowerment programs." },
      { question: "Do you have a buy-back policy?", answer: "We work closely with local farming communities and have programs that support farmer empowerment and sustainable agricultural practices." },
    ],
  },
  {
    title: "Business Partnership",
    faqs: [
      { question: "Do you work with retailers and supermarkets?", answer: "Yes, we supply to major retail chains, supermarkets, hotels, restaurants, and wholesalers across East Africa and internationally." },
      { question: "Can I become a distributor for your products?", answer: "Yes, we are always looking for reliable distribution partners. Contact us to discuss partnership opportunities." },
      { question: "Do you offer flexible order sizes?", answer: "Yes, we accommodate various order sizes from sample quantities to large bulk orders, tailored to your business needs." },
    ],
  },
];

const AccordionItem = ({ faq }: { faq: FAQ }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left font-medium text-sm hover:bg-secondary/50 transition"
      >
        {faq.question}
        {open ? <ChevronUp className="h-4 w-4 text-primary flex-shrink-0" /> : <ChevronDown className="h-4 w-4 text-primary flex-shrink-0" />}
      </button>
      {open && (
        <div className="px-5 pb-4 text-sm text-muted-foreground leading-relaxed">
          {faq.answer}
        </div>
      )}
    </div>
  );
};

const FAQs = () => (
  <Layout>
    {/* Hero */}
    <section className="relative h-48 md:h-56 flex items-center justify-center">
      <img src={heroBg} alt="FAQs" className="absolute inset-0 w-full h-full object-cover" width={1920} height={800} />
      <div className="absolute inset-0 bg-foreground/60" />
      <div className="relative z-10 text-center text-primary-foreground">
        <h1 className="text-3xl md:text-5xl font-bold">Frequently Asked Questions</h1>
        <p className="mt-2 opacity-90">Find answers to common questions about our products and services</p>
      </div>
    </section>

    {/* FAQ Sections */}
    <section className="max-w-3xl mx-auto px-4 py-12">
      {faqSections.map((section) => (
        <div key={section.title} className="mb-10">
          <h2 className="text-xl font-bold text-primary mb-4">{section.title}</h2>
          <div className="space-y-3">
            {section.faqs.map((faq) => (
              <AccordionItem key={faq.question} faq={faq} />
            ))}
          </div>
        </div>
      ))}
    </section>

    {/* CTA */}
    <section className="bg-foreground/90 py-16 text-center text-primary-foreground">
      <h2 className="text-3xl font-bold text-primary">Still Have Questions?</h2>
      <p className="mt-3 opacity-90">Our team is here to help. Contact us for personalized assistance.</p>
      <Link to="/contact" className="inline-block mt-6 border-2 border-primary-foreground text-primary-foreground px-8 py-3 rounded-full font-medium hover:bg-primary-foreground hover:text-foreground transition">
        Contact Us
      </Link>
    </section>
  </Layout>
);

export default FAQs;
