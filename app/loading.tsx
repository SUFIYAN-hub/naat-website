import { Loader2 } from 'lucide-react';

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <Loader2 className="w-16 h-16 animate-spin text-islamic-green mx-auto mb-4" />
        <p className="text-xl text-gray-600">Loading...</p>
      </div>
    </div>
  );
}