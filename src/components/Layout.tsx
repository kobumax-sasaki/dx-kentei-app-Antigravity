import React from 'react';
import { Robot, BookOpen } from '@phosphor-icons/react';

interface LayoutProps {
    children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
            <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-10">
                <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-indigo-600">
                        <Robot size={32} weight="duotone" />
                        <h1 className="text-xl font-bold tracking-tight">DX検定 マスター</h1>
                    </div>
                    <a
                        href="https://www.nextet.net/kentei/desc/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-slate-500 hover:text-indigo-600 transition-colors text-sm font-medium"
                    >
                        <BookOpen size={20} />
                        <span className="hidden sm:inline">公式サイト</span>
                    </a>
                </div>
            </header>
            <main className="max-w-4xl mx-auto px-4 py-8">
                {children}
            </main>
            <footer className="text-center py-8 text-slate-400 text-sm">
                <p>© 2026 DX Kentei Master. Not affiliated with the official organization.</p>
            </footer>
        </div>
    );
};
