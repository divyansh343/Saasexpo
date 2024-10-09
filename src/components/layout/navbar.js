'use client'
import { Container } from '@/components/ui/containers';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navItems = [
    { name: 'Nest', href: '/' },
    {
      name: 'Hunting Grounds',
      href: '/categories',
      subItems: [
        { name: 'Night Vision', href: '/categories/ai' },
        { name: 'Silent Flight', href: '/categories/productivity' },
        { name: 'Talon Sharpening', href: '/categories/development' },
      ],
    },
    { name: 'Prey', href: '/tasks' },
    { name: 'Owl Lore', href: '/about' },
  ];

  return (
    <nav className="bg-gradient-to-r from-gray-900 to-gray-800">
    <Container>
      <div className="flex items-center justify-between h-16">
        <Link href="/" className="flex-shrink-0">
          <span className="text-2xl font-bold text-amber-300">
            <span className="text-white">Owl</span>Hub
          </span>
        </Link>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <div key={item.name} className="relative group">
                  <Link
                    href={item.href}
                    className="text-amber-100 hover:text-amber-300 px-3 py-2 rounded-md text-sm font-medium"
                  >
                    {item.name}
                    {item.subItems && <ChevronDown className="inline-block ml-1 w-4 h-4" />}
                  </Link>
                  {item.subItems && (
                    <div className="absolute z-10 hidden group-hover:block bg-gray-800 shadow-lg rounded-md mt-2">
                      {item.subItems.map((subItem) => (
                        <Link
                          key={subItem.name}
                          href={subItem.href}
                          className="block px-4 py-2 text-sm text-amber-100 hover:bg-gray-700 hover:text-amber-300"
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-amber-100 hover:text-amber-300 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-amber-300"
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
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gradient-to-r from-gray-900 to-gray-800 rounded-b-lg">
              {navItems.map((item) => (
                <div key={item.name}>
                  <Link
                    href={item.href}
                    className="text-amber-100 hover:text-amber-300 block px-3 py-2 rounded-md text-base font-medium"
                  >
                    {item.name}
                  </Link>
                  {item.subItems && (
                    <div className="pl-4">
                      {item.subItems.map((subItem) => (
                        <Link
                          key={subItem.name}
                          href={subItem.href}
                          className="text-amber-200 hover:text-amber-300 block px-3 py-2 rounded-md text-sm"
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Container>
      )}
    </nav>
  );
};

export default Navbar;