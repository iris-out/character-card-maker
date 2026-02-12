import type { ReactNode } from 'react';
import { ThemeToggle } from './ThemeToggle';
import { LayoutTemplate } from 'lucide-react';

interface AppLayoutProps {
    children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
    return (
        <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
            {/* Header for Mobile / Logo area */}
            <header className="border-b border-border p-4 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-sm z-10">
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-primary rounded-lg">
                        <LayoutTemplate className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <h1 className="text-xl font-bold tracking-tight">CharCard Maker</h1>
                </div>
                <ThemeToggle />
            </header>

            {/* Main Content Grid */}
            <main className="container mx-auto p-4 md:p-6 lg:p-8 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
                    {children}
                </div>
            </main>

            <footer className="border-t border-border mt-12 py-6 text-center text-sm text-muted-foreground">
                <p><a href="mailto:irisout_@outlook.kr" className="hover:underline">_leo, irisout_@outlook.kr</a></p>
            </footer>
        </div>
    );
}
