import { useState } from "react";
import { Calendar, User, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import blogCity from "@/assets/blog-city.jpg";
import blogSustainable from "@/assets/blog-sustainable.jpg";
import blogWarehouse from "@/assets/blog-warehouse.jpg";
import blogHero from "@/assets/Pineapple,_nuts,_apples,_202604021413.jpeg";

const blogPosts = [
  { id: 1, title: "The Future of Agricultural Exports in East Africa", excerpt: "Discover how East African countries are revolutionizing agricultural exports with innovative practices and sustainable farming methods. Learn about emerging trends and opportunities in the global market.", image: blogCity, date: "March 15, 2024", author: "John Mwangi", category: "Industry News", readTime: "5 min read" },
  { id: 2, title: "Sustainable Farming Practices for Better Yields", excerpt: "Learn about the latest sustainable farming techniques that are helping farmers increase productivity while protecting the environment. From water conservation to organic farming methods.", image: blogSustainable, date: "March 10, 2024", author: "Sarah Kimani", category: "Sustainability", readTime: "4 min read" },
  { id: 3, title: "Understanding Global Supply Chains", excerpt: "A comprehensive guide to navigating international supply chains and logistics for agricultural products. Tips for efficient distribution and quality control.", image: blogWarehouse, date: "March 5, 2024", author: "Michael Otieno", category: "Logistics", readTime: "6 min read" },
];

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = ["All", "Industry News", "Sustainability", "Logistics"];
  const filteredPosts = selectedCategory === "All" ? blogPosts : blogPosts.filter(post => post.category === selectedCategory);
  const [selectedPost, setSelectedPost] = useState<typeof blogPosts[0] | null>(null);

  return (
    <div className="min-h-screen">
      <section className="relative h-[400px] flex items-center justify-center">
        <img src={blogHero} alt="Blog" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Blog</h1>
          <p className="text-lg max-w-2xl mx-auto px-4">Latest news and insights from Unis Bracas</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (<button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-6 py-2 rounded-full font-medium transition-colors ${selectedCategory === cat ? "bg-[#e69c34] text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>{cat}</button>))}
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, index) => (
            <motion.article key={post.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.1 }} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all cursor-pointer" onClick={() => setSelectedPost(post)}>
              <img src={post.image} alt={post.title} className="w-full h-56 object-cover" />
              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3"><span className="flex items-center gap-1"><Calendar className="h-4 w-4" />{post.date}</span><span className="flex items-center gap-1"><User className="h-4 w-4" />{post.author}</span></div>
                <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
                <p className="text-gray-600 mb-4">{post.excerpt.substring(0, 100)}...</p>
                <div className="flex justify-between items-center"><span className="text-sm text-[#e69c34] font-semibold">{post.readTime}</span><button className="text-[#e69c34] hover:text-[#d48a24] font-medium flex items-center gap-1">Read More <ArrowRight className="h-4 w-4" /></button></div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {selectedPost && (<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 overflow-y-auto" onClick={() => setSelectedPost(null)}><div className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}><div className="sticky top-0 bg-white p-4 border-b flex justify-between items-center"><h2 className="text-2xl font-bold">{selectedPost.title}</h2><button onClick={() => setSelectedPost(null)} className="text-gray-500 hover:text-gray-700 text-2xl">✕</button></div><img src={selectedPost.image} alt={selectedPost.title} className="w-full h-96 object-cover" /><div className="p-6"><div className="flex items-center gap-4 text-sm text-gray-500 mb-4"><span>📅 {selectedPost.date}</span><span>👤 {selectedPost.author}</span><span>⏱ {selectedPost.readTime}</span></div><p className="text-gray-700 leading-relaxed">{selectedPost.excerpt} Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p></div></div></div>)}
    </div>
  );
};

export default Blog;
