import { Link, useLocation } from "react-router-dom";
import { Home, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const Breadcrumb = () => {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  if (pathnames.length === 0) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white border-b border-gray-200 py-3 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-2 text-sm">
          <Link to="/" className="flex items-center gap-1 text-gray-600 hover:text-[#e69c34] transition-colors">
            <Home className="h-4 w-4" />
            <span>Home</span>
          </Link>
          
          {pathnames.map((name, index) => {
            const routeTo = `/${pathnames.slice(0, index + 1).join("/")}`;
            const isLast = index === pathnames.length - 1;
            const displayName = name.charAt(0).toUpperCase() + name.slice(1);
            
            return (
              <div key={name} className="flex items-center gap-2">
                <ChevronRight className="h-4 w-4 text-gray-400" />
                {isLast ? (
                  <span className="text-[#e69c34] font-semibold">{displayName}</span>
                ) : (
                  <Link to={routeTo} className="text-gray-600 hover:text-[#e69c34] transition-colors">
                    {displayName}
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default Breadcrumb;
