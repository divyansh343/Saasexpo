'use client'
import { Container } from '@/components/ui/containers';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Folder, CheckCircle, Sparkles, Send, Zap, ArrowRight } from 'lucide-react';
import VersionModal from '@/components/ui/version-modal';
import { useSponsorModal } from '@/components/ui/sponsor-context';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showVersionModal, setShowVersionModal] = useState(false);
  const { openSponsorModal } = useSponsorModal();

  const toggleMenu = () => setIsOpen(!isOpen);

  const navItems = [
    { name: 'Categories', href: '/categories', icon: <Folder className="w-3.5 h-3.5 text-sky-500" /> },
    { name: 'Tasks', href: '/tasks', icon: <CheckCircle className="w-3.5 h-3.5 text-indigo-500" /> },
  ];

  return (
    <>
      {/* Top iOS/macOS Frosted Announcement Bar */}
      <div className="w-full bg-white/60 backdrop-blur-xl border-b border-white/80 text-xs py-2 px-4 transition-all shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 text-slate-600">
          <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="flex h-2 w-2 rounded-full bg-sky-500 animate-pulse flex-shrink-0" />
            <span className="font-semibold text-slate-900 text-[11px] sm:text-xs">
              ⚡ Powered by SaaSExpo Partner Tier:
            </span>
            <span className="hidden sm:inline text-slate-500 text-xs">
              Feature your software for $199 for 60 Days — Only 2 slots left this cycle
            </span>
          </div>

          <button
            onClick={openSponsorModal}
            className="flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 hover:bg-sky-100/80 text-sky-700 border border-sky-200/80 text-[11px] font-semibold transition-all hover:scale-105 shadow-xs"
          >
            <span>Claim $199 Slot</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Main Sticky Liquid Glass Navbar */}
      <nav className="sticky top-0 z-40 w-full liquid-nav transition-all">
        <Container>
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo Brand */}
            <div className="flex items-center gap-3">
              <Link href="/" aria-label="SaaSExpo - Home" className="flex items-center gap-2.5 group">
                <div className="relative w-9 h-9 rounded-2xl bg-gradient-to-tr from-sky-500 via-indigo-500 to-pink-400 p-[1.5px] shadow-sm group-hover:shadow-[0_4px_16px_rgba(0,113,227,0.25)] transition-all">
                  <div className="w-full h-full bg-white rounded-2xl flex items-center justify-center">
                    <span className="text-slate-900 font-black text-lg tracking-tighter">S</span>
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-bold tracking-tight text-slate-900 flex items-center gap-1">
                    Saas<span className="text-sky-600">Expo</span>
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono tracking-wider -mt-1 hidden sm:inline">
                    LIQUID VERIFIED NEXUS
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-5">
              <div className="flex items-center space-x-1 p-1 rounded-full bg-slate-900/[0.04] border border-white/60">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-slate-600 hover:text-slate-900 px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 hover:bg-white/80 transition-all shadow-none hover:shadow-xs"
                  >
                    {item.icon}
                    {item.name}
                  </Link>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2.5">
                {/* Powered by SaaSExpo Button ($199/60d) */}
                <button
                  onClick={openSponsorModal}
                  className="px-4 py-2 rounded-full powered-by-badge text-xs font-semibold flex items-center gap-1.5 transition-all hover:scale-105"
                >
                  <Zap className="w-3.5 h-3.5 text-sky-600 fill-sky-600" />
                  <span>Powered by SaaSExpo</span>
                  <span className="ml-1 text-[10px] px-1.5 py-0.5 rounded-full bg-sky-100 text-sky-800 font-mono font-bold">$199/60d</span>
                </button>

                <button
                  onClick={() => setShowVersionModal(true)}
                  className="px-3.5 py-2 rounded-full liquid-pill text-slate-600 hover:text-slate-900 text-xs font-semibold flex items-center gap-1.5 transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                  What's New
                </button>

                <Link
                  href="https://tally.so/r/mRjZZQ"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Submit a software tool to SaaSExpo"
                  className="px-5 py-2 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs font-semibold flex items-center gap-1.5 shadow-[0_4px_14px_rgba(0,113,227,0.3)] transition-all hover:scale-105"
                >
                  <Send className="w-3 h-3 text-white" />
                  Submit Tool
                </Link>
              </div>
            </div>

            {/* Mobile menu toggle button */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={openSponsorModal}
                className="px-3 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-[11px] font-bold flex items-center gap-1"
              >
                <Zap className="w-3 h-3 fill-sky-600 text-sky-600" />
                <span>$199 / 60d</span>
              </button>
              <button
                onClick={toggleMenu}
                aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
                className="p-2 rounded-2xl liquid-pill text-slate-700 hover:text-slate-900"
              >
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </Container>

        {/* Mobile Dropdown Menu (iOS Sheet style) */}
        {isOpen && (
          <div className="md:hidden bg-white/90 border-t border-white/80 px-4 pt-4 pb-6 space-y-3 shadow-xl backdrop-blur-2xl animate-fade-in">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-slate-800 hover:text-sky-600 px-4 py-3 rounded-2xl text-sm font-semibold flex items-center gap-2 bg-white/70 border border-white/80 shadow-xs"
              >
                {item.icon}
                {item.name}
              </Link>
            ))}

            <div className="pt-2 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setIsOpen(false);
                  openSponsorModal();
                }}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-sky-500/20"
              >
                <Zap className="w-4 h-4 fill-white text-white" />
                <span>Get Powered by SaaSExpo — $199 for 60 Days</span>
              </button>

              <button
                onClick={() => {
                  setIsOpen(false);
                  setShowVersionModal(true);
                }}
                className="w-full py-2.5 rounded-2xl liquid-pill text-slate-700 text-xs font-semibold flex items-center justify-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                Explore What's New in v2.5
              </button>

              <Link
                href="https://tally.so/r/mRjZZQ"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Submit your software tool"
                onClick={() => setIsOpen(false)}
                className="w-full py-3 rounded-2xl bg-[#0071e3] text-white text-xs font-bold text-center flex items-center justify-center gap-2 shadow-sm"
              >
                <Send className="w-3.5 h-3.5 text-white" />
                Submit Your Tool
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
