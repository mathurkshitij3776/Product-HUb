import React from 'react';
import { Button } from './ui/button';
import { UserNav } from './user-nav';
import { LogoIcon } from './icons';
import type { User } from '../App';

type Page = 'picks' | 'product-detail' | 'submit-product' | 'deals' | 'admin' | 'login' | 'buyer-dashboard' | 'company-profile';

interface HeaderProps {
    user: User | null;
    onLogout: () => void;
    onNavigate: (page: Page) => void;
}

export const Header: React.FC<HeaderProps> = ({ user, onLogout, onNavigate }) => {
    return (
        <header className="border-b border-slate-800 bg-slate-900/50 sticky top-0 z-50 backdrop-blur-sm">
            <div className="container mx-auto px-4 flex items-center justify-between h-16">
                <div className="flex items-center gap-4">
                    <button onClick={() => onNavigate('picks')} className="flex items-center gap-2">
                        <LogoIcon />
                        <span className="text-xl font-bold">FounderPicks</span>
                    </button>
                    <nav className="hidden md:flex items-center gap-4 text-sm text-slate-400">
                         <button onClick={() => onNavigate('picks')} className="hover:text-white transition-colors">Picks</button>
                         <button onClick={() => onNavigate('deals')} className="hover:text-white transition-colors">Deals</button>
                         {user?.role === 'admin' && (
                            <button onClick={() => onNavigate('admin')} className="hover:text-white transition-colors">Admin</button>
                         )}
                    </nav>
                </div>
                <div className="flex items-center gap-4">
                    {user ? (
                        <>
                            <Button onClick={() => onNavigate('submit-product')} size="sm">Submit Product</Button>
                            <UserNav user={user} onLogout={onLogout} onNavigate={onNavigate} />
                        </>
                    ) : (
                        <Button onClick={() => onNavigate('login')} variant="outline" size="sm">
                            Log In / Sign Up
                        </Button>
                    )}
                </div>
            </div>
        </header>
    );
};