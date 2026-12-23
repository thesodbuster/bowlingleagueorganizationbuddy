import { useState } from 'react';
import { Link, useForm } from '@inertiajs/react';
import AdminLayout from '../../layouts/AdminLayout';

// League interface
interface League {
    id: number;
    name: string;
    day: string;
    start_time: string;
    year: number;
}
// Props definition for what comes through page component export definiton
interface Props {
    leagues: League[];
}

// Mapping of Weekday abbreviations to display strings
const weekdays = [
    ['Mon', 'Monday'],
    ['Tue', 'Tuesday'],
    ['Wed', 'Wednesday'],
    ['Thu', 'Thursday'],
    ['Fri', 'Friday'],
    ['Sat', 'Saturday'],
    ['Sun', 'Sunday'],
] as const;

export default function LeagueManager({ leagues }: Props) {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const currentYear = new Date().getFullYear();
    const form = useForm({
        name: '',
        day: '',
        start_time: '19:00',    // Default time to 7pm
        year: String(currentYear),  // Default year to current year
    });

    function closeAddModal() {
        form.resetAndClearErrors();
        setIsAddModalOpen(false);
    }

    function submit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post('/leagues', {
            onSuccess: () => {
                form.resetAndClearErrors();
                setIsAddModalOpen(false);
            },
        });
    }

    return (
        <AdminLayout activeTab="leagues">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h2 className="text-xl font-semibold">Leagues</h2>
                    <p className="mt-2 text-zinc-600">Manage the leagues in the system.</p>
                </div>
                <button
                    type="button"
                    onClick={() => setIsAddModalOpen(true)}
                    className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700"
                >
                    Add league
                </button>
            </div>

            <div className="mt-6 overflow-x-auto rounded-lg border border-zinc-200 bg-white">
                <table className="w-full text-left text-sm">
                    <caption className="sr-only">Leagues</caption>
                    <thead className="bg-zinc-100 text-xs uppercase text-zinc-600">
                        <tr>
                            <th scope="col" className="px-4 py-3">
                                Name
                            </th>
                            <th scope="col" className="px-4 py-3">
                                Day
                            </th>
                            <th scope="col" className="px-4 py-3">
                                Start time
                            </th>
                            <th scope="col" className="px-4 py-3">
                                Year
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200">
                        {leagues.length > 0 ? (
                            leagues.map((league) => (
                                <tr key={league.id}>
                                    <td className="px-4 py-3">
                                        <Link
                                            href={`/leagues/${league.id}`}
                                            className="font-medium text-zinc-900 hover:underline"
                                        >
                                            {league.name}
                                        </Link>
                                    </td>
                                    <td className="px-4 py-3">{league.day}</td>
                                    <td className="px-4 py-3">{league.start_time}</td>
                                    <td className="px-4 py-3">{league.year}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={4} className="px-4 py-6 text-center text-zinc-500">
                                    No leagues yet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {isAddModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6">
                    <section
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="add-league-title"
                        className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
                    >
                        <h2 id="add-league-title" className="text-xl font-semibold">
                            Add league
                        </h2>

                        <form onSubmit={submit} className="mt-5 space-y-4">
                            <div>
                                <label htmlFor="league-name" className="block text-sm font-medium text-zinc-800">
                                    League name
                                </label>
                                <input
                                    id="league-name"
                                    type="text"
                                    required
                                    maxLength={255}
                                    autoFocus
                                    value={form.data.name}
                                    onChange={(event) => form.setData('name', event.target.value)}
                                    className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900"
                                />
                                {form.errors.name && <p className="mt-1 text-sm text-red-600">{form.errors.name}</p>}
                            </div>

                            <div>
                                <label htmlFor="league-day" className="block text-sm font-medium text-zinc-800">
                                    Day
                                </label>
                                <select
                                    id="league-day"
                                    required
                                    value={form.data.day}
                                    onChange={(event) => form.setData('day', event.target.value)}
                                    className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900"
                                >
                                    <option value="" disabled>
                                        Select a day
                                    </option>
                                    {weekdays.map(([value, label]) => (
                                        <option key={value} value={value}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                                {form.errors.day && <p className="mt-1 text-sm text-red-600">{form.errors.day}</p>}
                            </div>

                            <div>
                                <label htmlFor="league-start-time" className="block text-sm font-medium text-zinc-800">
                                    Start time
                                </label>
                                <input
                                    id="league-start-time"
                                    type="time"
                                    required
                                    value={form.data.start_time}
                                    onChange={(event) => form.setData('start_time', event.target.value)}
                                    className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900"
                                />
                                {form.errors.start_time && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.start_time}</p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="league-year" className="block text-sm font-medium text-zinc-800">
                                    Year
                                </label>
                                <input
                                    id="league-year"
                                    type="number"
                                    step="1"
                                    required
                                    value={form.data.year}
                                    onChange={(event) => form.setData('year', event.target.value)}
                                    className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900"
                                />
                                {form.errors.year && <p className="mt-1 text-sm text-red-600">{form.errors.year}</p>}
                            </div>

                            <div className="flex justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={closeAddModal}
                                    className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={form.processing}
                                    className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-50"
                                >
                                    {form.processing ? 'Adding…' : 'Add league'}
                                </button>
                            </div>
                        </form>
                    </section>
                </div>
            )}
        </AdminLayout>
    );
}
