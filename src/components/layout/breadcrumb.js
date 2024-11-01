'use client'
import React from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

const Breadcrumb = () => {
  const pathname = usePathname();
  const [searchParams] = useSearchParams();
  const pathSegments = pathname.split('/').filter(Boolean);

  // Hide breadcrumb if on the homepage
  if (pathname === '/') return null;

  const breadcrumbItems = pathSegments.map((segment, index) => {
    const href = '/' + pathSegments.slice(0, index + 1).join('/') + (index === 0 ? `?${searchParams}` : '');
    const isLast = index === pathSegments.length - 1;
    return (
      <li key={index} className={`inline ${isLast ? 'text-white' : 'text-white'}`}>
        {!isLast ? (
          <Link href={href} legacyBehavior>
            <a className="hover:underline flex items-center">{segment.replace(/-/g, ' ')} <ChevronRight size={16} className="ml-2" /></a>
          </Link>
        ) : (
          <span className="flex items-center">{segment.replace(/-/g, ' ')} {index < pathSegments.length - 1 && <ChevronRight size={16} className="ml-2" />}</span>
        )}
      </li>
    );
  });

  return (
    <nav aria-label="breadcrumb">
      <ol className="list-none p-0 flex items-center">
        <li className="inline text-white">
          <Link href="/" legacyBehavior>
            <a className="hover:underline flex items-center text-sm">Home <ChevronRight size={16} className="ml-2" /></a>
          </Link>
        </li>
        {breadcrumbItems}
      </ol>
    </nav>
  );
};

export default Breadcrumb;