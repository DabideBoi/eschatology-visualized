'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/beliefs', label: 'What We Believe' },
  { href: '/prophecy', label: 'Prophecy Views' },
  { href: '/millennium', label: 'Millennium Views' },
  { href: '/rapture', label: 'Rapture Views' },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-sepia-dark border-b-2 border-crimson/30 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-center justify-between py-4">
          <Link 
            href="/" 
            className="text-2xl font-serif font-bold text-crimson-dark hover:text-crimson transition-colors mb-4 sm:mb-0"
          >
            Eschatology Visualized
          </Link>
          
          <nav className="flex flex-wrap justify-center gap-1 sm:gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'px-3 py-2 rounded-md text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-crimson text-white'
                      : 'text-crimson-dark hover:bg-sepia hover:text-crimson'
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
