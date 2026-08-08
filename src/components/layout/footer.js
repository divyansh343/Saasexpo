import { Container } from '@/components/ui/containers';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, Heart, Github, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  const ByCategories = [
    {
      title: 'Tools By Categories',
      categories: [
        { name: 'Productivity', href: '/productivity' },
        { name: 'Development', href: '/development' },
        { name: 'Design', href: '/design' },
        { name: 'Marketing', href: '/marketing' },
        { name: 'AI Generators', href: '/ai-tools' },
        { name: 'Data Science', href: '/data-science' },
        { name: 'Security', href: '/security' },
        { name: 'Analytics', href: '/analytics' },
        { name: 'Automation', href: '/automation' },
        { name: 'Gaming & Fantasy', href: '/gaming' },
      ],
    },
    {
      title: 'Popular Tasks',
      tasks: [
        { name: 'Task Management', href: '/task-management' },
        { name: 'Code Compilation', href: '/code-compilation' },
        { name: 'Graphic Design', href: '/graphic-design' },
        { name: 'Email Campaigns', href: '/email-campaigns' },
        { name: 'Chatbots', href: '/chatbots' },
        { name: 'Data Analysis', href: '/data-analysis' },
        { name: 'Content Scheduling', href: '/content-scheduling' },
        { name: 'Audio & Video Mixing', href: '/audio-mixing' },
      ],
    },
  ];

  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600 py-16">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-2">
              <Image
                src="/images/logo.png"
                alt="SaasExpo Logo"
                width={32}
                height={32}
                className="w-8 h-8 object-contain rounded-lg"
              />
              <span className="text-lg font-bold text-slate-900 tracking-tight">
                Saas<span className="gradient-text">Expo</span>
              </span>
              <span className="badge-v2 text-[10px] px-1.5 py-0.2 rounded-full">v2.5</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              The premier AI & SaaS directory nexus. Discover, compare, and implement next-gen software built for modern creators and growth startups.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          {ByCategories.map((column, idx) => (
            <div key={idx} className="md:col-span-1">
              <h4 className="text-sm font-bold mb-4 text-slate-900 uppercase tracking-wider">{column.title}</h4>
              <ul className="space-y-2 text-xs">
                {(column.categories || column.tasks).map((item, i) => (
                  <li key={i}>
                    <Link
                      href={`${column.categories ? '/categories' : '/tasks'}${item.href}`}
                      className="text-slate-600 hover:text-indigo-600 transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Version Info & Quick Links Column */}
          <div className="md:col-span-1 space-y-3">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Release Info</h4>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-2 shadow-xs">
              <div className="flex items-center justify-between text-indigo-700 font-semibold">
                <span>Version</span>
                <span className="badge-v2 text-[10px] px-2 py-0.5 rounded-full">v2.5.0</span>
              </div>
              <p className="text-[11px] text-slate-500">
                Released August 2026 with AI Matchmaker Wizard, instant search, & multi-tag dynamic filters.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="border-t border-slate-200 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p className="flex items-center gap-1">
            © 2026 SaasExpo. Built with <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500" opacity={0.9} /> for builders worldwide.
          </p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <Link href="/categories" className="hover:text-indigo-600 transition-colors">Categories</Link>
            <Link href="/tasks" className="hover:text-indigo-600 transition-colors">Tasks</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
