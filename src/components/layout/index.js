'use client'
import Footer from './footer';
import Main from './main';
import Navbar from './navbar';
import { SponsorProvider } from '@/components/ui/sponsor-context';

const Layout = ({ children }) => {
  return (
    <SponsorProvider>
      <div className="min-h-screen liquid-mesh-bg text-slate-900 flex flex-col justify-between selection:bg-sky-500 selection:text-white">
        <Navbar />
        <Main>{children}</Main>
        <Footer />
      </div>
    </SponsorProvider>
  );
};

export default Layout;
