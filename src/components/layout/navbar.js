'use client'
import { Container } from '@/components/ui/containers';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { Menu, X, ChevronDown, Search, Folder, CheckCircle, Sparkles, Send, Flame, Layers } from 'lucide-react';
import VersionModal from '@/components/ui/version-modal';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showVersionModal, setShowVersionModal] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navItems = [
    { name: 'Categories', href: '/categories', icon: <Folder className="w-4 h-4 mr-1.5 text-indigo-500" /> },
    { name: 'Tasks', href: '/tasks', icon: <CheckCircle className="w-4 h-4 mr-1.5 text-purple-500" /> },
  ];

  return (
    <>
      <nav className="sticky top-0 z-40 w-full glass-nav rounded-b-2xl shadow-sm transition-all">
        {/* Version 2.5 Announcement Bar */}
        <div className="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 border-b border-indigo-100/80 py-1.5 px-4">
          <Container>
            <div className="flex items-center justify-between text-xs text-indigo-950">
              <div className="flex items-center gap-2 mx-auto md:mx-0">
                <span className="badge-v2 px-2 py-0.5 rounded text-[10px]">NEW v2.5</span>
                <span className="font-medium">✨ AI Tool Matchmaker, 500+ SaaS Reviews & Live Multi-Tag Filters!</span>
              </div>
              <button
                onClick={() => setShowVersionModal(true)}
                className="hidden md:flex items-center gap-1 font-semibold text-indigo-600 hover:text-indigo-800 transition-colors underline underline-offset-2"
              >
                What's New in v2.5 <Sparkles className="w-3.5 h-3.5 text-pink-500" />
              </button>
            </div>
          </Container>
        </div>

        <Container>
          <div className="flex items-center justify-between h-16">
            {/* Logo Brand */}
            <div className="flex items-center gap-3">
              <Link href="/" className="flex items-center gap-2 group">
                <Image
                  src="/images/logo.png"
                  alt="SaasExpo Logo"
                  width={36}
                  height={36}
                  className="w-9 h-9 object-contain rounded-xl group-hover:scale-105 transition-transform"
                />
                <div className="flex flex-col">
                  <span className="text-lg font-extrabold tracking-tight text-slate-900 flex items-center gap-1.5">
                    Saas<span className="gradient-text">Expo</span>
                    <span className="badge-v2 text-[10px] px-1.5 py-0.2 rounded-full">v2.5</span>
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium -mt-1 hidden sm:inline">SaaS Directory & AI Nexus</span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-6">
              <div className="flex items-center space-x-1">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-slate-600 hover:text-indigo-600 px-3 py-2 rounded-xl text-sm font-medium flex items-center hover:bg-indigo-50/80 transition-colors"
                  >
                    {item.icon}
                    {item.name}
                  </Link>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowVersionModal(true)}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 hover:bg-indigo-100 text-xs font-semibold flex items-center gap-1.5 transition-all shadow-xs"
                >
                  <Sparkles className="w-3.5 h-3.5 text-pink-500" />
                  v2.5 Updates
                </button>

                <Link
                  href="https://tally.so/r/mRjZZQ"
                  target="_blank"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-indigo-600/20 transition-all hover:scale-105"
                >
                  <Send className="w-3.5 h-3.5" />
                  Submit Tool
                </Link>
              </div>
            </div>

            {/* Mobile menu toggle button */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={() => setShowVersionModal(true)}
                className="p-2 text-indigo-600 bg-indigo-50 rounded-lg text-xs font-semibold border border-indigo-200"
              >
                v2.5
              </button>
              <button
                onClick={toggleMenu}
                className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </Container>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div className="md:hidden bg-white/95 border-t border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-lg animate-fade-in">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-slate-700 hover:text-indigo-600 px-3 py-2.5 rounded-xl text-sm font-medium flex items-center bg-slate-50/80 border border-slate-100"
              >
                {item.icon}
                {item.name}
              </Link>
            ))}
            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  setIsOpen(false);
                  setShowVersionModal(true);
                }}
                className="w-full py-2.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-pink-500" />
                Explore What's New in v2.5
              </button>
              <Link
                href="https://tally.so/r/mRjZZQ"
                target="_blank"
                onClick={() => setIsOpen(false)}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-semibold text-center flex items-center justify-center gap-2 shadow-md"
              >
                <Send className="w-4 h-4" />
                Submit Tool ✨
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Version Release Popup Modal */}
      <VersionModal isOpen={showVersionModal} onClose={() => setShowVersionModal(false)} />
    </>
  );
};

export default Navbar;