
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, Menu, X, ChevronDown } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { 
      name: 'Products', 
      href: '/products',
      hasDropdown: true,
      subItems: [
        { name: 'Fuel Solutions', href: '/products/fuel-solutions' },
        { name: 'Lubricant Solutions', href: '/products/lubricant-solutions' },
        { name: 'Industrial & Specialty Chemicals', href: '/products/industrial-chemicals' },
        { name: 'Petroleum Products', href: '/products/petroleum-products' },
      ]
    },
    { name: 'Sustainable Initiatives', href: '/sustainability' },
    { name: 'Career', href: '/career' },
    { name: 'Contact Us', href: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <Link to="/" className="flex items-center">
              <img 
                src="/lovable-uploads/f73bc7a8-c5e4-4bab-b41e-ea0cbd6e0f91.png" 
                alt="Adinos Logo" 
                className="h-16 w-auto"
              />
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navigation.map((item) => (
                <div key={item.name} className="relative">
                  {item.hasDropdown ? (
                    <div 
                      className="relative"
                      onMouseEnter={() => setIsProductsOpen(true)}
                      onMouseLeave={() => setIsProductsOpen(false)}
                    >
                      <Link
                        to={item.href}
                        className={`font-medium transition-colors duration-200 flex items-center ${
                          isActive(item.href) || location.pathname.startsWith('/products/')
                            ? 'text-adinos-green border-b-2 border-adinos-green'
                            : 'text-adinos-navy hover:text-adinos-green'
                        }`}
                      >
                        {item.name}
                        <ChevronDown className={`ml-1 w-4 h-4 transition-transform duration-200 ${isProductsOpen ? 'rotate-180' : ''}`} />
                      </Link>
                      
                      {/* Dropdown Menu */}
                      <div className={`absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 transition-all duration-200 ${
                        isProductsOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                      }`}>
                        {item.subItems?.map((subItem) => (
                          <Link
                            key={subItem.name}
                            to={subItem.href}
                            className={`block px-4 py-2 text-sm transition-colors duration-200 ${
                              isActive(subItem.href)
                                ? 'text-adinos-green bg-green-50'
                                : 'text-adinos-navy hover:text-adinos-green hover:bg-gray-50'
                            }`}
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      to={item.href}
                      className={`font-medium transition-colors duration-200 ${
                        isActive(item.href)
                          ? 'text-adinos-green border-b-2 border-adinos-green'
                          : 'text-adinos-navy hover:text-adinos-green'
                      }`}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button 
                className="text-adinos-navy p-2"
                onClick={toggleMobileMenu}
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div className={`md:hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen 
            ? 'max-h-[500px] opacity-100' 
            : 'max-h-0 opacity-0 overflow-hidden'
        }`}>
          <nav className="bg-background border-t border-border px-4 py-2">
            {navigation.map((item) => (
              <div key={item.name}>
                <Link
                  to={item.href}
                  className={`block py-3 px-2 font-medium transition-colors duration-200 border-b border-border/50 ${
                    isActive(item.href) || (item.hasDropdown && location.pathname.startsWith('/products/'))
                      ? 'text-adinos-green bg-accent'
                      : 'text-adinos-navy hover:text-adinos-green hover:bg-accent/50'
                  }`}
                  onClick={closeMobileMenu}
                >
                  {item.name}
                </Link>
                {item.hasDropdown && item.subItems && (
                  <div className="pl-4">
                    {item.subItems.map((subItem) => (
                      <Link
                        key={subItem.name}
                        to={subItem.href}
                        className={`block py-2 px-2 text-sm transition-colors duration-200 border-b border-border/30 last:border-b-0 ${
                          isActive(subItem.href)
                            ? 'text-adinos-green bg-accent'
                            : 'text-muted-foreground hover:text-adinos-green hover:bg-accent/50'
                        }`}
                        onClick={closeMobileMenu}
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </header>

      {/* Overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-25 z-40 md:hidden"
          onClick={closeMobileMenu}
        />
      )}

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer Contact Snippet */}
      <footer className="bg-adinos-navy text-white">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-3 text-adinos-green">Adinos Newgen LLP</h3>
            <div className="flex flex-col md:flex-row justify-center items-center gap-4 text-sm text-gray-300">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-2 text-adinos-green" />
                <span>E47, MIDC, Daund, Kurkumbh MIDC, Pune – 413802</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-2 text-adinos-green" />
                <a href="mailto:connect@adinosnewgen.com" className="hover:text-adinos-green transition-colors">connect@adinosnewgen.com</a>
              </div>
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-2 text-adinos-green" />
                <a href="tel:+919820386287" className="hover:text-adinos-green transition-colors">+91 98203 86287</a>
              </div>
            </div>
            <div className="border-t border-gray-700 mt-4 pt-4">
              <p className="text-xs text-gray-400">
                © 2025 Adinos Newgen LLP. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
