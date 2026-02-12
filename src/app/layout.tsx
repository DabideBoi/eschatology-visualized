import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Eschatology Visualized - Understanding End Times Theology',
  description: 'An interactive educational resource for visualizing and understanding Christian End Times theology, including prophecy interpretation, millennial kingdom views, and rapture timing perspectives.',
  keywords: ['eschatology', 'end times', 'prophecy', 'millennium', 'rapture', 'theology', 'Christianity', 'Bible'],
  authors: [{ name: 'Eschatology Visualized' }],
  openGraph: {
    title: 'Eschatology Visualized',
    description: 'Interactive visualizations of Christian End Times theology',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="page-container">
        <Header />
        <main className="main-content">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
