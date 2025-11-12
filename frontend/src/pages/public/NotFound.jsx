import { Link } from 'react-router-dom';
import { Home, Search } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="text-center space-y-6">
        <div className="text-9xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
          404
        </div>
        <h1 className="text-3xl font-bold text-white">Page Not Found</h1>
        <p className="text-slate-400 max-w-md">
          Sorry, the page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            to="/"
            className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-cyan-500 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
          >
            <Home className="w-5 h-5" />
            <span>Go Home</span>
          </Link>
          <Link
            to="/browse"
            className="flex items-center space-x-2 bg-slate-800 border border-slate-700 text-white px-6 py-3 rounded-lg font-semibold hover:border-purple-500 transition-all"
          >
            <Search className="w-5 h-5" />
            <span>Browse Accounts</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
