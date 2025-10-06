import Link from 'next/link'
import { Metadata } from 'next'
 
export const metadata: Metadata = {
  title: '404 - Page Not Found | Vectoraft',
  description: 'The page you are looking for does not exist.',
  robots: {
    index: false,
    follow: false,
  },
}
 
export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#030303]">
      <div className="text-center px-4">
        <h1 className="text-6xl md:text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/80 mb-4">
          404
        </h1>
        <h2 className="text-2xl md:text-4xl font-semibold text-white mb-6">
          Page Not Found
        </h2>
        <p className="text-gray-400 mb-8 max-w-md mx-auto">
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>
        <Link 
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F16001] hover:bg-[#E85002] text-white font-medium transition-colors"
        >
          Return Home
        </Link>
      </div>
    </div>
  )
}
