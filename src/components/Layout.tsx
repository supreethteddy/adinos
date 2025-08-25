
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
  const [isFuelSolutionsOpen, setIsFuelSolutionsOpen] = useState(false);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { 
      name: 'Products', 
      href: '/products',
      hasDropdown: true,
      mainItems: [
        { name: 'Fuel Solutions', href: '/products/fuel-solutions', hasSubMenu: true },
        { name: 'Lubricant Solutions', href: '/products/lubricant-solutions' },
        { name: 'Industrial & Specialty Chemicals', href: '/products/industrial-chemicals' },
        { name: 'Petroleum Products', href: '/products/petroleum-products' }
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
                      
                      {/* Main Dropdown Menu */}
                      <div className={`absolute top-full left-0 mt-2 w-72 bg-white rounded-lg shadow-lg border border-gray-200 py-3 transition-all duration-200 z-50 ${
                        isProductsOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                      }`}>
                        {item.mainItems?.map((mainItem, index) => (
                          <div key={mainItem.name} className="relative">
                            {mainItem.hasSubMenu ? (
                              <div
                                onMouseEnter={() => setIsFuelSolutionsOpen(true)}
                                onMouseLeave={() => setIsFuelSolutionsOpen(false)}
                                className="relative"
                              >
                                <Link
                                  to={mainItem.href}
                                  className={`flex items-center justify-between px-4 py-2 text-sm transition-colors duration-200 ${
                                    isActive(mainItem.href) || location.pathname.startsWith('/products/fuel-') || location.pathname === '/products/renewable-fuels'
                                      ? 'text-adinos-green bg-green-50'
                                      : 'text-adinos-navy hover:text-adinos-green hover:bg-gray-50'
                                  }`}
                                >
                                  {mainItem.name}
                                  <ChevronDown className="w-4 h-4 ml-2 -rotate-90" />
                                </Link>
                                
                                {/* Sub-menu for Fuel Solutions */}
                                <div className={`absolute left-full top-0 ml-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 transition-all duration-200 z-60 ${
                                  isFuelSolutionsOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                                }`}>
                                  <Link
                                    to="/products/renewable-fuels"
                                    className={`block px-4 py-2 text-sm transition-colors duration-200 ${
                                      isActive('/products/renewable-fuels')
                                        ? 'text-adinos-green bg-green-50'
                                        : 'text-adinos-navy hover:text-adinos-green hover:bg-gray-50'
                                    }`}
                                  >
                                    Renewable Fuels
                                  </Link>
                                  <Link
                                    to="/products/fuel-additives"
                                    className={`block px-4 py-2 text-sm transition-colors duration-200 ${
                                      isActive('/products/fuel-additives')
                                        ? 'text-adinos-green bg-green-50'
                                        : 'text-adinos-navy hover:text-adinos-green hover:bg-gray-50'
                                    }`}
                                  >
                                    Fuel Additives
                                  </Link>
                                </div>
                              </div>
                            ) : (
                              <Link
                                to={mainItem.href}
                                className={`block px-4 py-2 text-sm transition-colors duration-200 ${
                                  isActive(mainItem.href)
                                    ? 'text-adinos-green bg-green-50'
                                    : 'text-adinos-navy hover:text-adinos-green hover:bg-gray-50'
                                }`}
                              >
                                {mainItem.name}
                              </Link>
                            )}
                            {index < (item.mainItems?.length || 0) - 1 && !mainItem.hasSubMenu && (
                              <div className="my-1 h-px bg-gray-100 mx-4" />
                            )}
                          </div>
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
                {item.hasDropdown && (
                  <div className="pl-4">
                    <Link to="/products/fuel-solutions" className={`block py-2 px-2 text-sm transition-colors duration-200 border-b border-border/30 ${isActive('/products/fuel-solutions') || location.pathname.startsWith('/products/fuel-') || location.pathname === '/products/renewable-fuels' ? 'text-adinos-green bg-accent' : 'text-muted-foreground hover:text-adinos-green hover:bg-accent/50'}`} onClick={closeMobileMenu}>Fuel Solutions</Link>
                    <div className="pl-4">
                      <Link to="/products/renewable-fuels" className={`block py-2 px-2 text-xs transition-colors duration-200 border-b border-border/30 ${isActive('/products/renewable-fuels') ? 'text-adinos-green bg-accent' : 'text-muted-foreground hover:text-adinos-green hover:bg-accent/50'}`} onClick={closeMobileMenu}>• Renewable Fuels</Link>
                      <Link to="/products/fuel-additives" className={`block py-2 px-2 text-xs transition-colors duration-200 border-b border-border/30 ${isActive('/products/fuel-additives') ? 'text-adinos-green bg-accent' : 'text-muted-foreground hover:text-adinos-green hover:bg-accent/50'}`} onClick={closeMobileMenu}>• Fuel Additives</Link>
                    </div>
                    <Link to="/products/lubricant-solutions" className={`block py-2 px-2 text-sm transition-colors duration-200 border-b border-border/30 ${isActive('/products/lubricant-solutions') ? 'text-adinos-green bg-accent' : 'text-muted-foreground hover:text-adinos-green hover:bg-accent/50'}`} onClick={closeMobileMenu}>Lubricant Solutions</Link>
                    <Link to="/products/industrial-chemicals" className={`block py-2 px-2 text-sm transition-colors duration-200 border-b border-border/30 ${isActive('/products/industrial-chemicals') ? 'text-adinos-green bg-accent' : 'text-muted-foreground hover:text-adinos-green hover:bg-accent/50'}`} onClick={closeMobileMenu}>Industrial & Specialty Chemicals</Link>
                    <Link to="/products/petroleum-products" className={`block py-2 px-2 text-sm transition-colors duration-200 ${isActive('/products/petroleum-products') ? 'text-adinos-green bg-accent' : 'text-muted-foreground hover:text-adinos-green hover:bg-accent/50'}`} onClick={closeMobileMenu}>Petroleum Products</Link>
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

      {/* Footer */}
      <footer className="bg-blue-900 text-white">
        <div className="container mx-auto px-4 py-12">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Company Info Section */}
            <div className="space-y-4">
              <div className="mb-4">
                <img 
                  src="https://adinos.in/assets/images/adinos-logo-light.png" 
                  alt="Adinos Logo" 
                  className="h-12 w-auto mb-4"
                />
              </div>
              <p className="text-gray-300 leading-relaxed">
                Adinos Newgen LLP - Molecules in Momentum. Powering industry with purpose through 
                sustainable fuels, advanced lubricants, and specialty chemicals.
              </p>
              <div className="flex space-x-4 mt-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links Section */}
            <div>
              <h3 className="text-xl font-semibold mb-6">Quick Links</h3>
              <ul className="space-y-3">
                <li>
                  <Link to="/" className="text-gray-300 hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-gray-300 hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/products" className="text-gray-300 hover:text-white transition-colors">
                    Products
                  </Link>
                </li>
                <li>
                  <Link to="/sustainability" className="text-gray-300 hover:text-white transition-colors">
                    Sustainable Initiatives
                  </Link>
                </li>
                <li>
                  <Link to="/career" className="text-gray-300 hover:text-white transition-colors">
                    Career
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-gray-300 hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Section */}
            <div>
              <h3 className="text-xl font-semibold mb-6">Contact</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <MapPin className="w-5 h-5 mr-3 mt-0.5 text-blue-400 flex-shrink-0" />
                  <span className="text-gray-300">
                    E47, MIDC, Daund, Kurkumbh MIDC, Pune – 413802
                  </span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 mr-3 text-blue-400" />
                  <a href="tel:+919820386287" className="text-gray-300 hover:text-white transition-colors">
                    +91 98203 86287
                  </a>
                </div>
                <div className="flex items-center">
                  <Mail className="w-5 h-5 mr-3 text-blue-400" />
                  <a href="mailto:connect@adinosnewgen.com" className="text-gray-300 hover:text-white transition-colors">
                    connect@adinosnewgen.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright Section */}
          <div className="border-t border-blue-800 pt-6">
            <div className="text-center">
              <p className="text-gray-400">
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
