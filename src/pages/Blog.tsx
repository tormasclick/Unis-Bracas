import { ArrowRight, Calendar, User } from "lucide-react";
import Layout from "@/components/Layout";
import heroBg from "@/assets/hero-bg.jpg";
import avocados from "@/assets/avocados.jpg";
import coffee from "@/assets/coffee.jpg";
import blogSustainable from "@/assets/blog-sustainable.jpg";
import honey from "@/assets/honey.jpg";
import apples from "@/assets/apples.jpg";
import blogWarehouse from "@/assets/blog-warehouse.jpg";

interface BlogPost {
  title: string;
  excerpt: string;
  img: string;
  date: string;
  author: string;
  category: string;
}

const posts: BlogPost[] = [
  { title: "The Rise of Kenyan Avocados in Global Markets", excerpt: "Discover how Kenyan Hass avocados have become a prized commodity in international trade, with exports reaching record highs.", img: avocados, date: "March 15, 2026", author: "Unis Bracas Team", category: "Market Insights" },
  { title: "East African Coffee: A Journey Through Flavor Profiles", excerpt: "From the bold Tanzanian Arabica to Uganda's robust Robusta, explore the diverse world of East African coffee.", img: coffee, date: "March 10, 2026", author: "Unis Bracas Team", category: "Product Spotlight" },
  { title: "Sustainable Farming: Our Commitment to the Environment", excerpt: "Learn about our sustainability practices, from water conservation to eco-friendly packaging initiatives.", img: blogSustainable, date: "March 5, 2026", author: "Unis Bracas Team", category: "Sustainability" },
  { title: "The Sweet Story of West Pokot Honey", excerpt: "Discover the unique production process and nutritional benefits of our 100% natural honey from West Pokot.", img: honey, date: "February 28, 2026", author: "Unis Bracas Team", category: "Product Spotlight" },
  { title: "Import Excellence: Bringing Global Fruits to East Africa", excerpt: "How we source premium apples, oranges, and grapes from around the world to serve local markets.", img: apples, date: "February 20, 2026", author: "Unis Bracas Team", category: "Business Updates" },
  { title: "Quality Assurance: Our ISO 22000 Certification Journey", excerpt: "Behind the scenes of our quality control processes and international certifications.", img: blogWarehouse, date: "February 15, 2026", author: "Unis Bracas Team", category: "Company News" },
];

const Blog = () => (
  <Layout>
    {/* Hero */}
    <section className="relative h-48 md:h-56 flex items-center justify-center">
      <img src={heroBg} alt="Blog" className="absolute inset-0 w-full h-full object-cover" width={1920} height={800} />
      <div className="absolute inset-0 bg-foreground/60" />
      <div className="relative z-10 text-center text-primary-foreground">
        <h1 className="text-3xl md:text-5xl font-bold">Our Blog</h1>
        <p className="mt-2 opacity-90">Insights, stories, and updates from Unis Bracas</p>
      </div>
    </section>

    {/* Posts Grid */}
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <article key={post.title} className="bg-background border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
            <div className="relative">
              <img src={post.img} alt={post.title} className="w-full h-48 object-cover" loading="lazy" />
              <span className="absolute top-3 left-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                {post.category}
              </span>
            </div>
            <div className="p-5">
              <h3 className="font-bold text-lg leading-snug">{post.title}</h3>
              <p className="text-sm text-muted-foreground mt-2 line-clamp-3">{post.excerpt}</p>
              <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" /> {post.date}
                </span>
                <span className="flex items-center gap-1">
                  <User className="h-3.5 w-3.5" /> {post.author}
                </span>
              </div>
              <button className="flex items-center gap-1 text-primary font-medium text-sm mt-4 hover:underline">
                Read More <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-2 mt-12">
        <button className="w-9 h-9 rounded-full bg-primary text-primary-foreground text-sm font-medium">1</button>
        <button className="w-9 h-9 rounded-full bg-secondary text-foreground text-sm font-medium hover:bg-secondary/80">2</button>
        <button className="w-9 h-9 rounded-full bg-secondary text-foreground text-sm font-medium hover:bg-secondary/80">3</button>
      </div>
    </section>

    {/* Newsletter CTA */}
    <section className="bg-foreground/90 py-16 text-center text-primary-foreground">
      <h2 className="text-3xl font-bold text-primary">Subscribe to Our Newsletter</h2>
      <p className="mt-3 opacity-90">Stay updated with the latest news, product launches, and industry insights</p>
      <div className="flex justify-center gap-3 mt-6 max-w-md mx-auto px-4">
        <input
          type="email"
          placeholder="Enter your email"
          className="flex-1 px-4 py-3 rounded-full bg-background text-foreground text-sm"
        />
        <button className="border-2 border-primary text-primary px-6 py-3 rounded-full font-medium hover:bg-primary hover:text-primary-foreground transition text-sm">
          Subscribe
        </button>
      </div>
    </section>
  </Layout>
);

export default Blog;
