
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, Menu, X, ChevronDown, MessageCircle } from 'lucide-react';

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
      subItems: [
        { 
          name: 'Fuel Solutions', 
          href: '/products/fuel-solutions',
          hasNestedDropdown: true,
          nestedItems: [
            { name: 'Renewable Fuels', href: '/products/fuel-solutions' },
            { name: 'Fuel Additives', href: '/products/fuel-additives' },
          ]
        },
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
                src="/lovable-uploads/069a82d6-6aed-403f-8bd8-bf676d2fc06b.png" 
                alt="Adinos Logo" 
                className="h-16 w-auto"
              />
              <img 
                src="/lovable-uploads/ef90562d-acd3-4252-9a90-a9f1abf5e959.png" 
                alt="Adinos - Molecules in Momentum" 
                className="h-14 w-auto"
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
                      <div className={`absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 transition-all duration-200 z-[100] ${
                        isProductsOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                      }`}>
                        {item.subItems?.map((subItem) => (
                          <div key={subItem.name} className="relative">
                            {subItem.hasNestedDropdown ? (
                              <div
                                className="relative"
                                onMouseEnter={() => setIsFuelSolutionsOpen(true)}
                                onMouseLeave={() => setIsFuelSolutionsOpen(false)}
                              >
                                <Link
                                  to={subItem.href}
                                  className={`block px-4 py-2 text-sm transition-colors duration-200 flex items-center justify-between ${
                                    isActive(subItem.href) || location.pathname.startsWith('/products/fuel-')
                                      ? 'text-adinos-green bg-green-50'
                                      : 'text-adinos-navy hover:text-adinos-green hover:bg-gray-50'
                                  }`}
                                >
                                  {subItem.name}
                                  <ChevronDown className="w-3 h-3 -rotate-90" />
                                </Link>
                                
                                {/* Nested Dropdown */}
                                <div className={`absolute left-full top-0 ml-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 transition-all duration-200 z-[110] ${
                                  isFuelSolutionsOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                                }`}>
                                  {subItem.nestedItems?.map((nestedItem) => (
                                    <Link
                                      key={nestedItem.name}
                                      to={nestedItem.href}
                                      className={`block px-4 py-2 text-sm transition-colors duration-200 ${
                                        isActive(nestedItem.href)
                                          ? 'text-adinos-green bg-green-50'
                                          : 'text-adinos-navy hover:text-adinos-green hover:bg-gray-50'
                                      }`}
                                    >
                                      {nestedItem.name}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            ) : (
                              <Link
                                to={subItem.href}
                                className={`block px-4 py-2 text-sm transition-colors duration-200 ${
                                  isActive(subItem.href)
                                    ? 'text-adinos-green bg-green-50'
                                    : 'text-adinos-navy hover:text-adinos-green hover:bg-gray-50'
                                }`}
                              >
                                {subItem.name}
                              </Link>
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
                {item.hasDropdown && item.subItems && (
                  <div className="pl-4">
                    {item.subItems.map((subItem) => (
                      <div key={subItem.name}>
                        <Link
                          to={subItem.href}
                          className={`block py-2 px-2 text-sm transition-colors duration-200 border-b border-border/30 ${
                            isActive(subItem.href) || (subItem.hasNestedDropdown && location.pathname.startsWith('/products/fuel-'))
                              ? 'text-adinos-green bg-accent'
                              : 'text-muted-foreground hover:text-adinos-green hover:bg-accent/50'
                          }`}
                          onClick={closeMobileMenu}
                        >
                          {subItem.name}
                        </Link>
                        {subItem.hasNestedDropdown && subItem.nestedItems && (
                          <div className="pl-4">
                            {subItem.nestedItems.map((nestedItem) => (
                              <Link
                                key={nestedItem.name}
                                to={nestedItem.href}
                                className={`block py-2 px-2 text-xs transition-colors duration-200 border-b border-border/20 last:border-b-0 ${
                                  isActive(nestedItem.href)
                                    ? 'text-adinos-green bg-accent'
                                    : 'text-muted-foreground hover:text-adinos-green hover:bg-accent/50'
                                }`}
                                onClick={closeMobileMenu}
                              >
                                {nestedItem.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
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

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <a
          href="https://wa.me/919321015655"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 flex items-center justify-center w-16 h-16 animate-pulse"
          aria-label="Contact us on WhatsApp"
        >
          <MessageCircle className="w-8 h-8" />
        </a>
      </div>


      {/* Footer */}
      <footer className="bg-blue-900 text-white">
        <div className="container mx-auto px-4 py-12">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Company Info Section */}
            <div className="space-y-6">
              {/* Creative Logo Section */}
              <div className="flex items-center justify-center md:justify-start">
                <div className="relative group max-w-sm">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-green-500/20 blur-xl rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  <div className="relative bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:border-white/40 transition-all duration-300 group-hover:transform group-hover:scale-105">
                    <img 
                      src="/lovable-uploads/c4b6fd40-615a-410e-b279-927d5efdcdab.png" 
                      alt="Adinos - Molecules in Momentum" 
                      className="h-16 w-auto mx-auto filter brightness-110 contrast-110 group-hover:brightness-125 transition-all duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-600/10 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </div>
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
                  <div className="text-gray-300">
                    <div className="font-medium text-white mb-1">Biofuel Refinery</div>
                    E47, MIDC Industrial estate, Kurkumbh MIDC, Taluka Daund, Dist Pune-413802, Maharashtra, India
                  </div>
                </div>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 mr-3 text-blue-400" />
                  <a 
                    href="https://wa.me/919321015655" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    +91 9321015655
                  </a>
                </div>
                <div className="flex items-center">
                  <MessageCircle className="w-5 h-5 mr-3 text-green-400" />
                  <a 
                    href="https://wa.me/919321015655" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    WhatsApp
                  </a>
                </div>
                <div className="flex items-center">
                  <Mail className="w-5 h-5 mr-3 text-blue-400" />
                  <div className="flex items-center gap-2">
                    <a 
                      href="https://mail.google.com/mail/?view=cm&fs=1&to=connect@adinosnewgen.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-300 hover:text-white transition-colors"
                      aria-label="Email us via Gmail"
                    >
                      connect@adinosnewgen.com
                    </a>
                    <button 
                      onClick={() => navigator.clipboard.writeText('connect@adinosnewgen.com')} 
                      className="text-xs text-blue-400 hover:text-blue-300 ml-1"
                      title="Copy email"
                    >
                      📋
                    </button>
                  </div>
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
