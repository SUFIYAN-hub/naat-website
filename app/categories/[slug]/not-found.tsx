import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4 text-center">
          <div className="text-8xl mb-4">📁</div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Category Not Found
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            The category you're looking for doesn't exist.
          </p>
          <Link href="/">
            <Button size="lg" className="bg-islamic-green hover:bg-islamic-green-dark text-white">
              Go Back Home
            </Button>
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}