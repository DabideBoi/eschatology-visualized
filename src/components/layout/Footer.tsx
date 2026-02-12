import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-sepia-dark border-t-2 border-crimson/30 py-6 mt-auto">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-sm text-crimson-dark">
              © {currentYear} Eschatology Visualized
            </p>
            <p className="text-xs text-textMuted mt-1">
              An educational resource for understanding Christian End Times theology
            </p>
          </div>
          
          <nav className="flex gap-4 text-sm">
            <Link 
              href="/prophecy" 
              className="text-crimson-dark hover:text-crimson transition-colors"
            >
              Prophecy
            </Link>
            <Link 
              href="/millennium" 
              className="text-crimson-dark hover:text-crimson transition-colors"
            >
              Millennium
            </Link>
            <Link 
              href="/rapture" 
              className="text-crimson-dark hover:text-crimson transition-colors"
            >
              Rapture
            </Link>
          </nav>
        </div>
        
        <div className="mt-4 pt-4 border-t border-sepia text-center">
          <p className="text-xs text-textMuted">
            This site presents various theological perspectives for educational purposes.
            <br />
            Always study Scripture and consult trusted teachers for your own understanding.
          </p>
        </div>
      </div>
    </footer>
  );
}
