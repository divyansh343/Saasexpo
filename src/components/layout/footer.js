import Link from 'next/link';
import { Container } from '@/components/ui/containers';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-8">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-semibold mb-4">Top Categories</h3>
            <ul className="space-y-2">
              <li><Link href="/categories/ai-tools" className="hover:text-white transition-colors">AI Tools</Link></li>
              <li><Link href="/categories/crm-software" className="hover:text-white transition-colors">CRM Software</Link></li>
              <li><Link href="/categories/project-management" className="hover:text-white transition-colors">Project Management Software</Link></li>
              <li><Link href="/categories/expense-management" className="hover:text-white transition-colors">Expense Management Software</Link></li>
              <li><Link href="/categories/video-conferencing" className="hover:text-white transition-colors">Video Conferencing Software</Link></li>
              <li><Link href="/categories" className="hover:text-white transition-colors">All Categories</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="/news" className="hover:text-white transition-colors">News</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="/partners" className="hover:text-white transition-colors">Partners</Link></li>
              <li><Link href="/investors" className="hover:text-white transition-colors">Investors</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Policies</h3>
            <ul className="space-y-2">
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Use</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/disclosure" className="hover:text-white transition-colors">Disclosure Policy</Link></li>
              <li><Link href="/cookie" className="hover:text-white transition-colors">Cookie Preferences</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Follow us</h3>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <span className="sr-only">Facebook</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
              {/* Add more social media icons here */}
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center mt-8">
          <div className="mb-4 md:mb-0">
            <Link href="/" className="text-2xl font-bold text-amber-300">
              <span className="text-white">Owl</span>Hub
            </Link>
            <p className="mt-2 text-sm">Discover the wisest SaaS tools for your business</p>
          </div>
          <nav className="mb-4 md:mb-0">
            <ul className="flex space-x-6">
              <li><Link href="/about" className="hover:text-amber-300 transition-colors">About</Link></li>
              <li><Link href="/categories" className="hover:text-amber-300 transition-colors">Categories</Link></li>
              <li><Link href="/tasks" className="hover:text-amber-300 transition-colors">Tasks</Link></li>
            </ul>
          </nav>
          <div className="flex space-x-4">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-300 transition-colors">
              {/* <GitHub size={20} /> */}
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-300 transition-colors">
              {/* <Twitter size={20} /> */}
            </a>
            <a href="mailto:info@owlhub.com" className="hover:text-amber-300 transition-colors">
              {/* <Mail size={20} /> */}
            </a>
          </div>
        </div>
        <div className="mt-8 text-center text-sm">
          <p>© {new Date().getFullYear()} OwlHub. All Rights Reserved.</p>
          <p className="mt-2">Crafted with wisdom for SaaS businesses.</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
