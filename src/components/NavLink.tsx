import { Link, useLocation } from "react-router-dom";

interface NavLinkProps {
  to: string;
  children: React.ReactNode;
}

const NavLink = ({ to, children }: NavLinkProps) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`relative px-3 py-2 transition-all duration-300 font-medium ${
        isActive 
          ? "text-[#e69c34]" 
          : "text-gray-700 hover:text-[#e69c34]"
      }`}
    >
      {children}
      {isActive && (
        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#e69c34] rounded-full animate-fade-in" />
      )}
    </Link>
  );
};

export default NavLink;
