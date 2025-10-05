'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Home, Users, Briefcase, MessageSquare, Bell, User, Grid } from 'lucide-react';

export default function Navigation() {
  const pathname = usePathname();

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo and Search */}
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                <span className="text-white font-bold text-sm">in</span>
              </div>
            </Link>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search jobs"
                className="pl-10 pr-4 py-2 w-80 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex items-center space-x-6">
            <Link 
              href="/" 
              className={`flex items-center space-x-1 transition-colors ${
                pathname === '/' ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="text-sm font-medium">Home</span>
            </Link>
            <Link 
              href="#" 
              className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <Users className="w-5 h-5" />
              <span className="text-sm font-medium">My Network</span>
            </Link>
            <Link 
              href="/jobs" 
              className={`flex items-center space-x-1 transition-colors ${
                pathname === '/jobs' ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <Briefcase className="w-5 h-5" />
              <span className="text-sm font-medium">Jobs</span>
            </Link>
            <Link 
              href="#" 
              className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <MessageSquare className="w-5 h-5" />
              <span className="text-sm font-medium">Messaging</span>
            </Link>
            <Link 
              href="#" 
              className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <Bell className="w-5 h-5" />
              <span className="text-sm font-medium">Notifications</span>
            </Link>
          </nav>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            <button className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium hover:bg-blue-700 transition-colors">
              Try Premium for $0
            </button>
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-gray-600" />
            </div>
            <button className="text-gray-600 hover:text-blue-600 transition-colors">
              <Grid className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}



