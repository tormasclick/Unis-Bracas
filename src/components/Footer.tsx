import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-foreground text-secondary py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="Unis Bracas" className="h-8 w-8" />
              <span className="text-lg font-bold text-primary">Unis Bracas</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Premium agricultural import & export since 2020. Sustainability, Reliability,
              Excellence in Global Trade.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {["Home", "About Us", "Products", "Gallery", "Blog"].map((item) => (
                <li key={item}>
                  <Link to={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "-")}`} className="text-muted-foreground hover:text-primary transition">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                +254 722 936335
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                info@unisbracas.com
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                Mogotio 16, Road, Westland, Nairobi
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="flex gap-3">
              {["Facebook", "Twitter", "LinkedIn", "Instagram"].map((social) => (
                <a key={social} href="#" className="w-9 h-9 rounded-full bg-muted/20 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-muted/30 transition text-xs font-bold">
                  {social[0]}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-muted/20 mt-10 pt-6 text-center text-sm text-muted-foreground">
          © 2026 Unis Bracas (UB Holdings). All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
