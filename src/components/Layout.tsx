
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
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/95 border-b border-gray-200/50 shadow-lg shadow-black/5">
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/80 via-white to-green-50/80 opacity-60"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(120,119,198,0.1),transparent_50%)] opacity-40"></div>
        
        <div className="container mx-auto px-4 relative">
          <div className="flex justify-between items-center py-4">
            {/* Logo with enhanced styling */}
            <Link to="/" className="flex items-center group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-green-600/10 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500 scale-150"></div>
              <div className="relative bg-white/50 backdrop-blur-sm rounded-xl p-2 border border-white/60 group-hover:border-white/80 transition-all duration-300 group-hover:shadow-lg">
                <img 
                  src="/lovable-uploads/f73bc7a8-c5e4-4bab-b41e-ea0cbd6e0f91.png" 
                  alt="Adinos Logo" 
                  className="h-12 w-auto transition-transform duration-300 group-hover:scale-105 filter brightness-110"
                />
              </div>
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-2">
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
                        className={`relative px-4 py-2 font-semibold text-sm transition-all duration-300 flex items-center rounded-lg hover:bg-white/70 backdrop-blur-sm border border-transparent hover:border-white/60 hover:shadow-md ${
                          isActive(item.href) || location.pathname.startsWith('/products/')
                            ? 'text-adinos-green bg-green-50/80 border-green-200/60 shadow-sm'
                            : 'text-adinos-navy hover:text-adinos-green'
                        }`}
                      >
                        {item.name}
                        <ChevronDown className={`ml-1 w-4 h-4 transition-transform duration-300 ${isProductsOpen ? 'rotate-180' : ''}`} />
                        {(isActive(item.href) || location.pathname.startsWith('/products/')) && (
                          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-gradient-to-r from-transparent via-adinos-green to-transparent"></div>
                        )}
                      </Link>
                      
                      {/* Enhanced Dropdown Menu */}
                      <div className={`absolute top-full left-0 mt-3 w-72 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200/50 py-3 transition-all duration-300 z-[100] ${
                        isProductsOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-2'
                      }`}>
                        <div className="absolute -top-1 left-8 w-2 h-2 bg-white/95 border-l border-t border-gray-200/50 transform rotate-45"></div>
                        {item.subItems?.map((subItem, index) => (
                          <div key={subItem.name} className="relative">
                            {subItem.hasNestedDropdown ? (
                              <div
                                className="relative"
                                onMouseEnter={() => setIsFuelSolutionsOpen(true)}
                                onMouseLeave={() => setIsFuelSolutionsOpen(false)}
                              >
                                <Link
                                  to={subItem.href}
                                  className={`block px-5 py-3 text-sm font-medium transition-all duration-200 flex items-center justify-between rounded-lg mx-2 ${
                                    isActive(subItem.href) || location.pathname.startsWith('/products/fuel-')
                                      ? 'text-adinos-green bg-gradient-to-r from-green-50/80 to-green-100/60 shadow-sm'
                                      : 'text-adinos-navy hover:text-adinos-green hover:bg-gradient-to-r hover:from-gray-50/60 hover:to-gray-100/40'
                                  }`}
                                >
                                  <span>{subItem.name}</span>
                                  <ChevronDown className="w-4 h-4 -rotate-90 opacity-60" />
                                </Link>
                                
                                {/* Enhanced Nested Dropdown */}
                                <div className={`absolute left-full top-0 ml-3 w-52 bg-white/95 backdrop-blur-xl rounded-xl shadow-xl border border-gray-200/50 py-2 transition-all duration-300 z-[110] ${
                                  isFuelSolutionsOpen ? 'opacity-100 visible translate-x-0' : 'opacity-0 invisible translate-x-2'
                                }`}>
                                  <div className="absolute -left-1 top-4 w-2 h-2 bg-white/95 border-l border-t border-gray-200/50 transform rotate-45"></div>
                                  {subItem.nestedItems?.map((nestedItem) => (
                                    <Link
                                      key={nestedItem.name}
                                      to={nestedItem.href}
                                      className={`block px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg mx-2 ${
                                        isActive(nestedItem.href)
                                          ? 'text-adinos-green bg-gradient-to-r from-green-50/80 to-green-100/60'
                                          : 'text-adinos-navy hover:text-adinos-green hover:bg-gradient-to-r hover:from-gray-50/60 hover:to-gray-100/40'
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
                                className={`block px-5 py-3 text-sm font-medium transition-all duration-200 rounded-lg mx-2 ${
                                  isActive(subItem.href)
                                    ? 'text-adinos-green bg-gradient-to-r from-green-50/80 to-green-100/60 shadow-sm'
                                    : 'text-adinos-navy hover:text-adinos-green hover:bg-gradient-to-r hover:from-gray-50/60 hover:to-gray-100/40'
                                }`}
                              >
                                {subItem.name}
                              </Link>
                            )}
                            {index < (item.subItems?.length || 0) - 1 && (
                              <div className="h-px bg-gradient-to-r from-transparent via-gray-200/60 to-transparent mx-4 my-1"></div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      to={item.href}
                      className={`relative px-4 py-2 font-semibold text-sm transition-all duration-300 rounded-lg hover:bg-white/70 backdrop-blur-sm border border-transparent hover:border-white/60 hover:shadow-md ${
                        isActive(item.href)
                          ? 'text-adinos-green bg-green-50/80 border-green-200/60 shadow-sm'
                          : 'text-adinos-navy hover:text-adinos-green'
                      }`}
                    >
                      {item.name}
                      {isActive(item.href) && (
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-gradient-to-r from-transparent via-adinos-green to-transparent"></div>
                      )}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            {/* Enhanced Mobile menu button */}
            <div className="md:hidden">
              <button 
                className={`relative p-3 rounded-xl transition-all duration-300 backdrop-blur-sm border hover:shadow-lg ${
                  isMobileMenuOpen 
                    ? 'bg-adinos-green/10 text-adinos-green border-adinos-green/30' 
                    : 'bg-white/60 text-adinos-navy border-white/60 hover:bg-white/80 hover:border-white/80'
                }`}
                onClick={toggleMobileMenu}
                aria-label="Toggle mobile menu"
              >
                <div className="relative w-6 h-6">
                  <div className={`absolute inset-0 transition-all duration-300 ${isMobileMenuOpen ? 'rotate-180 opacity-0' : 'rotate-0 opacity-100'}`}>
                    <Menu className="w-6 h-6" />
                  </div>
                  <div className={`absolute inset-0 transition-all duration-300 ${isMobileMenuOpen ? 'rotate-0 opacity-100' : '-rotate-180 opacity-0'}`}>
                    <X className="w-6 h-6" />
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Enhanced Mobile Navigation Menu */}
        <div className={`md:hidden transition-all duration-500 ease-out ${
          isMobileMenuOpen 
            ? 'max-h-[600px] opacity-100' 
            : 'max-h-0 opacity-0 overflow-hidden'
        }`}>
          <div className="relative">
            {/* Background gradient for mobile menu */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-blue-50/90 to-green-50/90 backdrop-blur-xl"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(120,119,198,0.1),transparent_70%)]"></div>
            
            <nav className="relative border-t border-gray-200/60 px-4 py-4 space-y-1">
              {navigation.map((item, index) => (
                <div key={item.name} className="space-y-1">
                  <Link
                    to={item.href}
                    className={`block py-3 px-4 font-semibold text-base rounded-xl transition-all duration-300 border ${
                      isActive(item.href) || (item.hasDropdown && location.pathname.startsWith('/products/'))
                        ? 'text-adinos-green bg-gradient-to-r from-green-50/90 to-green-100/70 border-green-200/60 shadow-sm'
                        : 'text-adinos-navy hover:text-adinos-green hover:bg-gradient-to-r hover:from-gray-50/70 hover:to-white/80 border-transparent hover:border-gray-200/40 hover:shadow-sm'
                    }`}
                    onClick={closeMobileMenu}
                  >
                    {item.name}
                  </Link>
                  {item.hasDropdown && item.subItems && (
                    <div className="pl-4 space-y-1">
                      {item.subItems.map((subItem) => (
                        <div key={subItem.name} className="space-y-1">
                          <Link
                            to={subItem.href}
                            className={`block py-2 px-4 text-sm font-medium rounded-lg transition-all duration-300 border ${
                              isActive(subItem.href) || (subItem.hasNestedDropdown && location.pathname.startsWith('/products/fuel-'))
                                ? 'text-adinos-green bg-gradient-to-r from-green-50/80 to-green-100/60 border-green-200/40'
                                : 'text-gray-600 hover:text-adinos-green hover:bg-gradient-to-r hover:from-gray-50/60 hover:to-white/70 border-transparent hover:border-gray-200/30'
                            }`}
                            onClick={closeMobileMenu}
                          >
                            {subItem.name}
                          </Link>
                          {subItem.hasNestedDropdown && subItem.nestedItems && (
                            <div className="pl-4 space-y-1">
                              {subItem.nestedItems.map((nestedItem) => (
                                <Link
                                  key={nestedItem.name}
                                  to={nestedItem.href}
                                  className={`block py-2 px-4 text-xs font-medium rounded-lg transition-all duration-300 border ${
                                    isActive(nestedItem.href)
                                      ? 'text-adinos-green bg-gradient-to-r from-green-50/70 to-green-100/50 border-green-200/30'
                                      : 'text-gray-500 hover:text-adinos-green hover:bg-gradient-to-r hover:from-gray-50/50 hover:to-white/60 border-transparent hover:border-gray-200/20'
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
                  {index < navigation.length - 1 && (
                    <div className="h-px bg-gradient-to-r from-transparent via-gray-200/60 to-transparent mx-4 my-2"></div>
                  )}
                </div>
              ))}
            </nav>
          </div>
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
              <div className="relative group max-w-44">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-green-500/20 blur-xl rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                <div className="relative bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:border-white/40 transition-all duration-300 group-hover:transform group-hover:scale-105">
                  <img 
                    src="/lovable-uploads/f73bc7a8-c5e4-4bab-b41e-ea0cbd6e0f91.png" 
                    alt="Adinos Logo" 
                    className="h-16 w-auto mx-auto filter brightness-110 contrast-110 group-hover:brightness-125 transition-all duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-600/10 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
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
                    E47, MIDC, Daund, Kurkumbh MIDC, Pune – 413802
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
