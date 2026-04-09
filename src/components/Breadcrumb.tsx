import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaChevronRight } from 'react-icons/fa';

const Breadcrumb = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter(x => x);

  return (
    <nav className="bg-gradient-to-r from-gray-50 to-white rounded-lg p-4 mb-6 shadow-sm">
      <div className="container mx-auto">
        <ol className="flex items-center space-x-2 text-sm">
          <li>
            <Link to="/" className="text-gray-600 hover:text-green-600 transition flex items-center">
              <FaHome className="mr-1" /> Home
            </Link>
          </li>
          {pathnames.map((name, index) => {
            const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
            const isLast = index === pathnames.length - 1;
            const displayName = name.charAt(0).toUpperCase() + name.slice(1);
            
            return (
              <li key={name} className="flex items-center">
                <FaChevronRight className="text-gray-400 text-xs mx-2" />
                {isLast ? (
                  <span className="text-green-600 font-semibold">{displayName}</span>
                ) : (
                  <Link to={routeTo} className="text-gray-600 hover:text-green-600 transition">
                    {displayName}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
};

export default Breadcrumb;
