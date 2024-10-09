import Link from 'next/link';
import { Container } from '@/components/ui/containers';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-amber-100 py-8 border-t border-gray-800">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <Link href="/" className="text-2xl font-bold text-amber-300">
              <span className="text-white">Owl</span>Hub
            </Link>
            <p className="mt-2 text-sm">Discover the wisest tools for your digital nest</p>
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
          <p className="mt-2">Crafted with wisdom by night owls.</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
