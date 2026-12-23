import type { ReactNode } from 'react';
import { Link } from '@inertiajs/react';

// Assets
import BobImage from '../../images/BobAtTheLanes.jpeg';

type AdminTab = 'dashboard' | 'bowlers' | 'leagues' | 'users' | 'settings';

interface Props {
    activeTab: AdminTab;
    children: ReactNode;
}

const tabs: { id: AdminTab; label: string; href: string | null }[] = [
    { id: 'dashboard', label: 'Dashboard', href: '/admin-dashboard' },
    { id: 'bowlers', label: 'Bowlers', href: '/bowlers' },
    { id: 'leagues', label: 'Leagues', href: '/leagues' },
    { id: 'users', label: 'Users', href: null },
    { id: 'settings', label: 'Settings', href: null },
];

export default function AdminLayout({ activeTab, children }: Props) {
    return (
        <main className="min-h-screen bg-zinc-50 text-zinc-900" style={{ backgroundImage: `url(${BobImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
            <header className="border-b border-black-200 bg-[#d08729]">
                <h1 className="px-6 py-8 text-center text-3xl font-semibold tracking-tight">
                    Blob Admin Page
                </h1>

                <nav
                    aria-label="Admin navigation"
                    className="flex justify-center gap-2 px-4 pb-4"
                >
                    {tabs.map((tab) => {
                        const className =
                            activeTab === tab.id
                                ? 'rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white'
                                : 'rounded-md px-4 py-2 text-sm font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900';

                        return tab.href ? (
                            <Link
                                key={tab.id}
                                href={tab.href}
                                aria-current={activeTab === tab.id ? 'page' : undefined}
                                className={className}
                            >
                                {tab.label}
                            </Link>
                        ) : (
                            <span
                                key={tab.id}
                                aria-disabled="true"
                                title="Coming soon"
                                className="cursor-not-allowed rounded-md px-4 py-2 text-sm font-medium text-zinc-400"
                            >
                                {tab.label}
                            </span>
                        );
                    })}
                </nav>
            </header>

            <section className="mx-auto w-full max-w-7xl px-6 py-8">
                {children}
            </section>
        </main>
        
    );
}
