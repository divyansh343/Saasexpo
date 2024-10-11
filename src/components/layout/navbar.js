'use client'
import { Container } from '@/components/ui/containers';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ChevronDown, Search } from 'lucide-react';
import Image from 'next/image';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navItems = [
    { name: 'Software', href: '/software', icon: '🌐' },
    { name: 'Services', href: '/services', icon: '🛠️' },
    { name: 'G2 for Business', href: '/business', icon: '💼' },
  ];

  return (
    <nav className=" shadow-sm">
      <Container>
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0">
            <div className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-3xl">🦉</span>
            </div>
            </Link>
            <div className="hidden md:block ml-4">
              <div className="flex items-baseline space-x-2">
                {navItems.map((item) => (
                  <div key={item.name} className="relative group">
                    <Link
                      href={item.href}
                      className="text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium flex items-center"
                    >
                      <span className="mr-1">{item.icon}</span>
                      {item.name}
                      <ChevronDown className="inline-block ml-1 w-4 h-4" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center">
            <div className="relative mr-4">
              <input
                type="text"
                placeholder="Search products..."
                className="bg-gray-100 text-gray-700 rounded-full py-2 px-4 pl-10 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            </div>
            <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-md text-sm font-medium mr-2">
              Write a Review
            </button>
            <button className="bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium">
              Join or Log in
            </button>
          </div>
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-green-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-green-500"
            >
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </Container>
      {/* Mobile menu */}
      {isOpen && (
        <Container>
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white rounded-b-lg">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-green-600 block px-3 py-2 rounded-md text-base font-medium"
                >
                  <span className="mr-2">{item.icon}</span>
                  {item.name}
                </Link>
              ))}
              <div className="mt-4">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full bg-gray-100 text-gray-700 rounded-full py-2 px-4 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div className="mt-4 space-y-2">
                <button className="w-full bg-gray-100 text-gray-700 px-4 py-2 rounded-md text-sm font-medium">
                  Write a Review
                </button>
                <button className="w-full bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium">
                  Join or Log in
                </button>
              </div>
            </div>
          </div>
        </Container>
      )}
    </nav>
  );
};

export default Navbar;