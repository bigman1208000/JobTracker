import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Briefcase, FileText, Plus, Search } from 'lucide-react';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    const location = useLocation();

    const navigation = [
        { name: 'Jobs', href: '/', icon: Search, current: location.pathname === '/' },
        { name: 'Applications', href: '/applications', icon: FileText, current: location.pathname === '/applications' },
        { name: 'Post Job', href: '/create-job', icon: Plus, current: location.pathname === '/create-job' },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navigation */}
            <nav className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <Link to="/" className="flex items-center space-x-2">
                                <Briefcase className="h-8 w-8 text-blue-600" />
                                <span className="text-xl font-bold text-gray-900">JobTracker</span>
                            </Link>
                        </div>

                        <div className="flex items-center space-x-8">
                            {navigation.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <Link
                                        key={item.name}
                                        to={item.href}
                                        className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${item.current
                                                ? 'text-blue-600 bg-blue-50'
                                                : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                                            }`}
                                    >
                                        <Icon className="h-4 w-4" />
                                        <span>{item.name}</span>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {children}
            </main>
        </div>
    );
};

export default Layout;