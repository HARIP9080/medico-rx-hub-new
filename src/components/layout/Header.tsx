import { Link } from 'react-router-dom';
import { 
  ShoppingCart, 
  User, 
  Search, 
  Menu, 
  X, 
  Heart,
  Phone,
  MapPin
} from 'lucide-react';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { RootState } from '@/store';
import { selectCartItemsCount } from '@/store/slices/cartSlice';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const cartItemsCount = useSelector(selectCartItemsCount);
  const { user } = useSelector((state: RootState) => state.auth);

  const categories = [
    { name: 'Pain Relief', slug: 'pain-relief' },
    { name: 'Vitamins', slug: 'vitamins' },
    { name: 'First Aid', slug: 'first-aid' },
    { name: 'Skincare', slug: 'skincare' },
    { name: 'Cold & Flu', slug: 'cold-flu' },
    { name: 'Digestive Health', slug: 'digestive-health' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground py-2">
        <div className="container-wide flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <a href="tel:1-800-MEDICO" className="flex items-center gap-1 hover:opacity-80 transition-opacity">
              <Phone className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">1-800-MEDICO</span>
            </a>
            <span className="hidden md:flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              Free shipping on orders over $50
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/track-order" className="hover:opacity-80 transition-opacity">
              Track Order
            </Link>
            <Link to="/help" className="hover:opacity-80 transition-opacity hidden sm:inline">
              Help
            </Link>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="bg-card shadow-soft border-b border-border">
        <div className="container-wide py-4">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 flex-shrink-0">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">M</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-foreground leading-none">Medico</h1>
                <p className="text-xs text-muted-foreground">Pharma</p>
              </div>
            </Link>

            {/* Search bar - desktop */}
            <div className="hidden md:flex flex-1 max-w-xl mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search medicines, vitamins, health products..."
                  className="pl-10 pr-4 h-11 bg-secondary border-0 focus:bg-card input-focus"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Mobile search toggle */}
              <Button 
                variant="ghost" 
                size="icon" 
                className="md:hidden"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
              >
                <Search className="h-5 w-5" />
              </Button>

              {/* Wishlist */}
              <Button variant="ghost" size="icon" className="hidden sm:flex">
                <Heart className="h-5 w-5" />
              </Button>

              {/* Cart */}
              <Link to="/cart" className="relative">
                <Button variant="ghost" size="icon">
                  <ShoppingCart className="h-5 w-5" />
                  {cartItemsCount > 0 && (
                    <Badge 
                      className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-accent text-accent-foreground text-xs"
                    >
                      {cartItemsCount}
                    </Badge>
                  )}
                </Button>
              </Link>

              {/* User */}
              {user ? (
                <Link to="/profile">
                  <Button variant="ghost" size="icon">
                    <User className="h-5 w-5" />
                  </Button>
                </Link>
              ) : (
                <Link to="/login">
                  <Button variant="default" size="sm" className="hidden sm:flex">
                    Sign In
                  </Button>
                  <Button variant="ghost" size="icon" className="sm:hidden">
                    <User className="h-5 w-5" />
                  </Button>
                </Link>
              )}

              {/* Mobile menu toggle */}
              <Button 
                variant="ghost" 
                size="icon" 
                className="md:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile search */}
          {isSearchOpen && (
            <div className="md:hidden mt-4 animate-fade-in">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search products..."
                  className="pl-10 pr-4 h-11 bg-secondary border-0"
                  autoFocus
                />
              </div>
            </div>
          )}
        </div>

        {/* Categories nav - desktop */}
        <nav className="hidden md:block border-t border-border">
          <div className="container-wide">
            <ul className="flex items-center gap-1 py-2 overflow-x-auto">
              <li>
                <Link to="/products">
                  <Button variant="ghost" size="sm" className="text-sm font-medium">
                    All Products
                  </Button>
                </Link>
              </li>
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link to={`/products?category=${category.slug}`}>
                    <Button variant="ghost" size="sm" className="text-sm">
                      {category.name}
                    </Button>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Mobile menu */}
        {isMenuOpen && (
          <nav className="md:hidden border-t border-border animate-fade-in">
            <div className="container-wide py-4">
              <ul className="space-y-1">
                <li>
                  <Link 
                    to="/products" 
                    className="block py-2 px-3 rounded-lg hover:bg-secondary transition-colors font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    All Products
                  </Link>
                </li>
                {categories.map((category) => (
                  <li key={category.slug}>
                    <Link 
                      to={`/products?category=${category.slug}`}
                      className="block py-2 px-3 rounded-lg hover:bg-secondary transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {category.name}
                    </Link>
                  </li>
                ))}
                <li className="pt-4 border-t border-border mt-4">
                  {user ? (
                    <Link 
                      to="/profile"
                      className="block py-2 px-3 rounded-lg hover:bg-secondary transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      My Account
                    </Link>
                  ) : (
                    <Link 
                      to="/login"
                      className="block py-2 px-3 rounded-lg hover:bg-secondary transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Sign In / Register
                    </Link>
                  )}
                </li>
              </ul>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
