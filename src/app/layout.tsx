import './globals.css';
import ReduxProvider from '@/providers/ReduxProvider';
import SmoothScrollScript from '@/components/ui/SmoothScrollScript';
import Link from 'next/link';

export const metadata = {
  title: 'QuantumQuasar Tech - Future-Ready Solutions',
  description: 'Professional tech services including biometric security, CCTV, solar systems, and custom software development',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <SmoothScrollScript />
      </head>
      <body 
        className="min-h-screen bg-background text-foreground"
        suppressHydrationWarning
      >
        <ReduxProvider>
          <div className="min-h-screen flex flex-col">
            <header className="bg-card/80 backdrop-blur-md border-b border-border sticky top-0 z-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-4">
                  <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    QuantumQuasar
                  </Link>
                  <nav className="hidden md:flex space-x-8">
                    <Link href="/" className="text-foreground/80 hover:text-primary transition">Home</Link>
                    <Link href="/products" className="text-foreground/80 hover:text-primary transition">Products</Link>
                    <Link href="/services" className="text-foreground/80 hover:text-primary transition">Services</Link>
                    <Link href="/portfolio" className="text-foreground/80 hover:text-primary transition">Portfolio</Link>
                    <Link href="/about" className="text-foreground/80 hover:text-primary transition">About</Link>
                    <Link href="/blog" className="text-foreground/80 hover:text-primary transition">Blog</Link>
                  </nav>
                </div>
              </div>
            </header>
            <main className="flex-1">
              {children}
            </main>
            <footer className="bg-card border-t border-border py-8">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <p className="text-card-foreground">&copy; 2025 QuantumQuasar Tech. All rights reserved.</p>
                <p className="text-muted-foreground mt-2">Professional tech solutions for the future</p>
              </div>
            </footer>
          </div>
        </ReduxProvider>
      </body>
    </html>
  );
}