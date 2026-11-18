'use client'
import { Container } from '@/components/ui/containers';
import Link from 'next/link';
import { Sparkles, Heart, Github, Twitter, Linkedin, Zap, ArrowRight, ShieldCheck, Lock, Bot } from 'lucide-react';
import { useSponsorModal } from '@/components/ui/sponsor-context';
import siteConfig from '../../../site-config';

const Footer = () => {
  const { openSponsorModal } = useSponsorModal();

  const ByCategories = [
    {
      title: 'Tools By Categories',
      categories: [
        { name: 'Productivity', href: '/productivity' },
        { name: 'Development', href: '/development' },
        { name: 'Design', href: '/design' },
        { name: 'Marketing', href: '/marketing' },
        { name: 'AI Tools', href: '/ai-tools' },
        { name: 'Data Science', href: '/data-science' },
        { name: 'Security', href: '/security' },
        { name: 'Automation', href: '/automation' },
      ],
    },
    {
      title: 'Popular Tasks',
      tasks: [
        { name: 'Task Management', href: '/task-management' },
        { name: 'Code Generation', href: '/code-compilation' },
        { name: 'Graphic Design', href: '/graphic-design' },
        { name: 'Email Campaigns', href: '/email-campaigns' },
        { name: 'Chatbots & Agents', href: '/chatbots' },
        { name: 'Data Analysis', href: '/data-analysis' },
        { name: 'Content Scheduling', href: '/content-scheduling' },
      ],
    },
  ];

  return (
    <footer className="bg-white/60 backdrop-blur-2xl border-t border-slate-200/80 text-slate-600 pt-16 pb-12 transition-all">
      <Container>
        {/* iOS/macOS Liquid Bento Sponsor Callout */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl liquid-glass border border-white/90 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden shadow-lg shadow-slate-200/50">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100/80 border border-sky-200 text-sky-800 text-xs font-semibold">
              <Zap className="w-3.5 h-3.5 fill-sky-600 text-sky-600" />
              Sponsorship Open for Q4
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Power Your Brand with SaaSExpo — $199 for 60 Days
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Guaranteed #1 placement across the entire directory, holographic verified partner badge, dofollow backlink, and 12.5K newsletter audience reach.
            </p>
          </div>

          <button
            onClick={openSponsorModal}
            className="px-6 py-3 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs font-bold flex items-center gap-2 shadow-[0_4px_16px_rgba(0,113,227,0.3)] transition-all hover:scale-105 flex-shrink-0"
          >
            <span>Claim $199 Slot</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-2xl bg-gradient-to-tr from-sky-500 via-indigo-500 to-pink-400 p-[1.5px] shadow-xs">
                <div className="w-full h-full bg-white rounded-2xl flex items-center justify-center">
                  <span className="text-slate-900 font-black text-sm">S</span>
                </div>
              </div>
              <span className="text-lg font-bold text-slate-900 tracking-tight">
                Saas<span className="text-sky-600">Expo</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              The premier AI & SaaS directory nexus. Discover, compare, and implement next-gen software built for modern creators and growth startups.
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={siteConfig.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit SaaSExpo on X (Twitter)"
                className="p-2.5 rounded-2xl liquid-pill text-slate-600 hover:text-slate-900 transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit SaaSExpo on GitHub"
                className="p-2.5 rounded-2xl liquid-pill text-slate-600 hover:text-slate-900 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit SaaSExpo on LinkedIn"
                className="p-2.5 rounded-2xl liquid-pill text-slate-600 hover:text-slate-900 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          {ByCategories.map((column, idx) => (
            <div key={idx} className="md:col-span-1">
              <h4 className="text-xs font-bold mb-4 text-slate-900 uppercase tracking-wider">{column.title}</h4>
              <ul className="space-y-2 text-xs">
                {(column.categories || column.tasks).map((item, i) => (
                  <li key={i}>
                    <Link
                      href={`${column.categories ? '/categories' : '/tasks'}${item.href}`}
                      className="text-slate-600 hover:text-sky-600 transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Version Info & Security Column */}
          <div className="md:col-span-1 space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Nexus Architecture</h4>
            <div className="p-4 rounded-2xl liquid-glass border border-white/90 text-xs space-y-2">
              <div className="flex items-center justify-between text-sky-700 font-semibold">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
                  Verified Build
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 font-mono font-bold">v2.5.0</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Liquid glass architecture, instant AI Matchmaker, dynamic multi-tag search, and verified uptime checks for every listed tool.
              </p>
              <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px]">
                <a
                  href="/llms.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sky-600 hover:underline font-semibold"
                >
                  <Bot className="w-3 h-3" />
                  <span>AI Crawler /llms.txt</span>
                </a>
                <span className="text-slate-400 font-mono">100% Crawlable</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="border-t border-slate-200/80 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p className="flex items-center gap-1">
            © 2026 SaaSExpo. Engineered with precision for software creators worldwide.
          </p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-4 sm:mt-0">
            <Link href="/categories" className="hover:text-slate-900 transition-colors">Categories</Link>
            <Link href="/tasks" className="hover:text-slate-900 transition-colors">Tasks</Link>
            <a href="/llms.txt" className="hover:text-slate-900 transition-colors">llms.txt</a>
            <a href="/sitemap.xml" className="hover:text-slate-900 transition-colors">Sitemap</a>
            <button onClick={openSponsorModal} className="text-sky-600 hover:underline font-semibold">Powered by SaaSExpo ($199)</button>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
