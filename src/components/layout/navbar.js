'use client'
import { Container } from '@/components/ui/containers';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ChevronDown, Search, Plus, Folder, CheckCircle, Text } from 'lucide-react';
import { supabase } from '@/utils/supabase/supabase';
import { Button } from '@/shadcn/ui/button';
import Image from 'next/image';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navItems = [
    { name: 'Categories', href: '/categories', icon: <Folder className="w-4 h-4 mr-2" /> },
    { name: 'Tasks', href: '/tasks', icon: <CheckCircle className="w-4 h-4 mr-2" /> },
  ];

  const handleGoogleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/api/auth/callback`,
      },
    });

    if (error) {
      console.error('Error logging in with Google:', error);
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 rounded-b-3xl">
      <Container>
        <div className="flex items-center justify-between h-18">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0">
              <div className="w-32 h-20 rounded-full flex items-center justify-center flex-shrink-0 md:w-32 md:h-20">
                <Image className="text-3xl hidden md:inline h-10 w-10" height={200} width={200} src='/images/logo.png' alt='logo' />
                <span className="text-2xl ml-5 pl-1 font-bold font-['Outfit'] md:ml-0 text-[#002A3A]">SaasExpo</span>
              </div>
            </Link>
          </div>
          <div className="hidden md:flex items-center">
            {/* <div className="relative mr-4 hidden lg:block">
              <input
                type="text"
                placeholder="Search tools..."
                className="bg-white text-gray-700 rounded-full py-2 px-4 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            </div> */}
            <div className="hidden md:block ml-4">
              <div className="flex items-baseline space-x-2">
                {navItems.map((item) => (
                  <div key={item.name} className="relative group">
                    <Link
                      href={item.href}
                      className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium flex items-center"
                    >
                      {item.icon}
                      {item.name}
                      <ChevronDown className="inline-block ml-1 w-4 h-4" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
            {/* <button className="bg-white text-gray-700 px-4 py-2 rounded-md text-sm font-medium mr-2 hover:bg-blue-50">
             <Text size={18} className='inline-block mx-1' />Posts
            </button> */}
            <Link href="/posts" className=" text-gray-700 px-4 py-2 rounded-md text-sm font-medium mr-2 flex items-center hover:bg-blue-50">
              Posts
            </Link>
            <Link href="https://tally.so/r/mRjZZQ" target='_blank' className="inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2 mr-2">
              {/* <Plus className="w-4 h-4 mr-1" /> */}
              Submit ✨
            </Link>
            {/* <button
              onClick={handleGoogleLogin}
              className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
            >
              Login with Google
            </button> */}
          </div>
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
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
                  className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base font-medium flex items-center"
                >
                  {item.icon}
                  {item.name}
                </Link>
              ))}
              <div className="mt-4">
                <input
                  type="text"
                  placeholder="Search tools..."
                  className="w-full bg-white text-gray-700 rounded-full py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="mt-4 space-y-2">
                <Link href='/posts'>
                  <button className="w-full bg-white text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-50">
                    Posts
                  </button>
                </ Link>
                <button className="w-full bg-white text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-50">
                  Write a Review
                </button>
                <button href="https://tally.so/r/mRjZZQ" target='_blank' className="w-full bg-white text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-50">
                  Submit ✨
                </button>
                {/* <button
                  onClick={handleGoogleLogin}
                  className="w-full bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
                >
                  Login with Google
                </button> */}
              </div>
            </div>
          </div>
        </Container>
      )}
    </nav>
  );
};

export default Navbar;