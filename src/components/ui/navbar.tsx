import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-800 bg-gray-950/95 backdrop-blur">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <div className="rounded-lg bg-gray-800 p-2">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">Mike DeHart</span>
          </Link>
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/">
              <Button variant="ghost" className="text-gray-300 hover:text-white">Home</Button>
            </Link>
            <Link to="/portfolio">
              <Button variant="ghost" className="text-gray-300 hover:text-white">Portfolio</Button>
            </Link>
          </div>
          <button
            type="button"
            className="md:hidden p-2 text-gray-300 hover:text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-800 bg-gray-950">
            <Link to="/" className="block py-2 text-gray-300 hover:text-white" onClick={() => setIsMenuOpen(false)}>
              Home
            </Link>
            <Link to="/portfolio" className="block py-2 text-gray-300 hover:text-white" onClick={() => setIsMenuOpen(false)}>
              Portfolio
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
