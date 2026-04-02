import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import Layout from "@/components/Layout";
import contactHero from "@/assets/contact-hero.jpg";

const contactInfo = [
  { icon: Phone, title: "Give Us A Call", details: ["+254 722 936335"] },
  { icon: Mail, title: "Send Us A Message", details: ["info@unisbracas.com"] },
  { icon: MapPin, title: "Office Location", details: ["Mogotio 16, Road, Westland, Nairobi, Kenya"] },
  { icon: Clock, title: "Business Hours", details: ["Monday - Friday: 8:00 AM - 6:00 PM", "Saturday: 9:00 AM - 2:00 PM"] },
];

const subjects = [
  "General Inquiry",
  "Product Information",
  "Export Services",
  "Import Services",
  "Partnership Opportunities",
  "Other",
];

const Contact = () => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", form);
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-56 md:h-72 flex items-center justify-center">
        <img src={contactHero} alt="Nairobi skyline" className="absolute inset-0 w-full h-full object-cover" width={1920} height={512} />
        <div className="absolute inset-0 bg-foreground/60" />
        <div className="relative z-10 text-center text-primary-foreground">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">Contact Us</h1>
          <p className="text-lg opacity-90">Get in touch with our team</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">
          {/* Left - Get In Touch */}
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Get In Touch</h2>
            <p className="text-muted-foreground mb-8">
              We'd love to hear from you. Whether you have a question about our products,
              services, pricing, or anything else, our team is ready to answer all your questions.
            </p>

            <div className="space-y-6">
              {contactInfo.map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    {item.details.map((d, i) => (
                      <p key={i} className="text-muted-foreground text-sm">{d}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="mt-8 rounded-lg overflow-hidden h-48 bg-muted">
              <iframe
                title="Unis Bracas Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15955.27!2d36.78!3d-1.27!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMcKwMTYnMTIuMCJTIDM2wrA0Nic0OC4wIkU!5e0!3m2!1sen!2ske!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right - Form */}
          <div className="bg-background border border-border rounded-xl p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-foreground mb-6">Send Us A Message</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="John Doe"
                  required
                  maxLength={100}
                  value={form.fullName}
                  onChange={handleChange}
                  className="w-full border border-border rounded-md px-4 py-2.5 text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    required
                    maxLength={255}
                    value={form.email}
                    onChange={handleChange}
                    className="w-full border border-border rounded-md px-4 py-2.5 text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+254 123 456789"
                    maxLength={20}
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full border border-border rounded-md px-4 py-2.5 text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Company Name</label>
                <input
                  type="text"
                  name="company"
                  placeholder="Your Company"
                  maxLength={100}
                  value={form.company}
                  onChange={handleChange}
                  className="w-full border border-border rounded-md px-4 py-2.5 text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Subject *</label>
                <select
                  name="subject"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full border border-border rounded-md px-4 py-2.5 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="">Select a subject</option>
                  {subjects.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Message *</label>
                <textarea
                  name="message"
                  placeholder="Tell us about your inquiry..."
                  required
                  maxLength={1000}
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full border border-border rounded-md px-4 py-2.5 text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground py-3 rounded-md font-medium flex items-center justify-center gap-2 hover:opacity-90 transition"
              >
                <Send className="h-4 w-4" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
