import Layout from "@/components/Layout";
import { CheckCircle, Globe, Users, Target, Eye } from "lucide-react";
import aboutHero from "@/assets/about-hero.jpg";
import aboutWelcome from "@/assets/about-welcome.jpg";

const coreValues = [
  { icon: CheckCircle, title: "Excellence", desc: "We maintain the highest standards in everything we do, from sourcing to delivery" },
  { icon: Globe, title: "Sustainability", desc: "Environmental responsibility and ethical practices guide our operations" },
  { icon: Users, title: "Partnership", desc: "Building long-term relationships based on trust, reliability, and mutual growth" },
];

const orderingInfo = [
  { title: "Ordering Process", items: ["Dedicated account managers", "Online ordering platform", "Flexible order sizes", "Sample orders available"] },
  { title: "Shipping Options", items: ["Air freight: 2-4 days", "Sea freight: 14-30 days", "Temperature-controlled", "Full documentation support"] },
  { title: "Payment Terms", items: ["Letter of Credit (L/C)", "Telegraphic Transfer (T/T)", "Flexible terms for established customers"] },
  { title: "Quality Assurance", items: ["GAP, HACCP, ISO 22000 certified", "Regular field inspections", "Full traceability"] },
];

const sustainability = [
  { title: "Environmental Care", items: ["Water conservation techniques", "Eco-friendly packaging initiatives", "Carbon footprint reduction efforts"] },
  { title: "Agricultural Excellence", items: ["Integrated Pest Management", "Organic farming support", "Sustainable farming practices"] },
  { title: "Community Impact", items: ["Fair trade practices", "Community support programs", "Farmer empowerment initiatives"] },
];

const About = () => (
  <Layout>
    {/* Hero */}
    <section className="relative h-48 md:h-64 flex items-center justify-center">
      <img src={aboutHero} alt="About" className="absolute inset-0 w-full h-full object-cover" width={1920} height={512} />
      <div className="absolute inset-0 bg-foreground/60" />
      <div className="relative z-10 text-center text-primary-foreground">
        <h1 className="text-3xl md:text-5xl font-bold">About Unis Bracas</h1>
        <p className="mt-2 opacity-90">Your trusted source for premium agricultural exports since 2020</p>
      </div>
    </section>

    {/* Welcome */}
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4">Welcome to Unis Bracas</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Your trusted source for premium agricultural exports. We specialize in delivering
            top-quality produce from Kenya & Tanzania /East Africa to global markets.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Founded in 2020, we have developed a reputation for high-quality products and
            excellent customer service. With a wide range of products, we serve customers
            around the world.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Our commitment to excellence, sustainability, and customer satisfaction sets us
            apart in the agricultural export industry.
          </p>
        </div>
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img src={aboutWelcome} alt="Fresh produce" className="w-full h-80 object-cover" loading="lazy" width={640} height={512} />
        </div>
      </div>
    </section>

    {/* Mission & Vision */}
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8">
        <div className="bg-background border border-border rounded-2xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <Target className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold">Our Mission</h3>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Deliver excellence, sustainability, and reliability in global trade. We are
            committed to connecting East African farmers with global markets while
            maintaining the highest standards of quality and ethical practices.
          </p>
        </div>
        <div className="bg-background border border-border rounded-2xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <Eye className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold">Our Vision</h3>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Enrich the business community through sustainable, innovative solutions
            that empower growth and contribute to a brighter future. We aim to
            become Africa's leading agricultural export brand recognized globally.
          </p>
        </div>
      </div>
    </section>

    {/* Core Values */}
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-12">Our Core Values</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {coreValues.map((v) => (
            <div key={v.title} className="text-center">
              <div className="w-16 h-16 bg-foreground rounded-full flex items-center justify-center mx-auto mb-4">
                <v.icon className="h-8 w-8 text-primary-foreground" />
              </div>
              <h4 className="font-bold text-lg mb-2">{v.title}</h4>
              <p className="text-sm text-muted-foreground">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Ordering & Shipping */}
    <section className="py-16 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Ordering & Shipping</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {orderingInfo.map((info) => (
            <div key={info.title} className="bg-background rounded-2xl border border-border p-6 shadow-sm">
              <h4 className="font-bold text-primary mb-4">{info.title}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {info.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Sustainability */}
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Sustainability Practices</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {sustainability.map((s) => (
            <div key={s.title} className="bg-background border border-border rounded-2xl p-6 shadow-sm">
              <h4 className="font-bold mb-4">{s.title}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {s.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default About;
