import { Link, useForm } from '@inertiajs/react';
import AdminLayout from '../../layouts/AdminLayout';

interface League {
    id: number;
    name: string;
    day: string;
    start_time: string;
    year: number;
}

interface Bowler {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
}

interface Props {
    league: League;
    bowlers: Bowler[];
    available_bowlers: Bowler[];
}

export default function LeaguePage({ league, bowlers, available_bowlers }: Props) {
    const form = useForm({ bowler_id: '' });
    const assignedBowlerIds = new Set(bowlers.map((bowler) => bowler.id));
    const unassignedBowlers = available_bowlers.filter((bowler) => !assignedBowlerIds.has(bowler.id));

    function submit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post(`/leagues/${league.id}/bowlers`, {
            onSuccess: () => form.reset(),
        });
    }

    return (
        <AdminLayout activeTab="leagues">
            <Link href="/leagues" className="text-sm font-medium text-zinc-700 hover:underline">
                Back to leagues
            </Link>

            <section className="mt-4 rounded-lg border border-zinc-200 bg-white p-6">
                <h2 className="text-2xl font-semibold">{league.name}</h2>
                <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
                    <div>
                        <dt className="font-medium text-zinc-500">Day</dt>
                        <dd className="mt-1 text-zinc-900">{league.day}</dd>
                    </div>
                    <div>
                        <dt className="font-medium text-zinc-500">Start time</dt>
                        <dd className="mt-1 text-zinc-900">{league.start_time}</dd>
                    </div>
                    <div>
                        <dt className="font-medium text-zinc-500">Year</dt>
                        <dd className="mt-1 text-zinc-900">{league.year}</dd>
                    </div>
                </dl>
            </section>

            <section className="mt-8">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h2 className="text-xl font-semibold">Bowlers</h2>
                        <p className="mt-1 text-zinc-600">Bowlers mapped to this league.</p>
                    </div>

                    {unassignedBowlers.length > 0 ? (
                        <form onSubmit={submit} className="flex flex-wrap items-end gap-3">
                            <div>
                                <label
                                    htmlFor="league-bowler"
                                    className="block text-sm font-medium text-zinc-800"
                                >
                                    Add an existing bowler
                                </label>
                                <select
                                    id="league-bowler"
                                    required
                                    value={form.data.bowler_id}
                                    onChange={(event) => form.setData('bowler_id', event.target.value)}
                                    className="mt-1 min-w-56 rounded-md border border-zinc-300 px-3 py-2 text-zinc-900"
                                >
                                    <option value="" disabled>
                                        Select a bowler
                                    </option>
                                    {unassignedBowlers.map((bowler) => (
                                        <option key={bowler.id} value={bowler.id}>
                                            {bowler.first_name} {bowler.last_name} ({bowler.email})
                                        </option>
                                    ))}
                                </select>
                                {form.errors.bowler_id && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.bowler_id}</p>
                                )}
                            </div>
                            <button
                                type="submit"
                                disabled={form.processing}
                                className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-50"
                            >
                                {form.processing ? 'Adding…' : 'Add bowler'}
                            </button>
                        </form>
                    ) : (
                        <p className="text-sm text-zinc-500">
                            {available_bowlers.length === 0
                                ? 'Create a bowler before assigning one to this league.'
                                : 'All existing bowlers are already assigned.'}
                        </p>
                    )}
                </div>

                <div className="mt-5 overflow-x-auto rounded-lg border border-zinc-200 bg-white">
                    <table className="w-full text-left text-sm">
                        <caption className="sr-only">Bowlers in {league.name}</caption>
                        <thead className="bg-zinc-100 text-xs uppercase text-zinc-600">
                            <tr>
                                <th scope="col" className="px-4 py-3">Name</th>
                                <th scope="col" className="px-4 py-3">Email</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-200">
                            {bowlers.length > 0 ? (
                                bowlers.map((bowler) => (
                                    <tr key={bowler.id}>
                                        <td className="px-4 py-3">
                                            {bowler.first_name} {bowler.last_name}
                                        </td>
                                        <td className="px-4 py-3">{bowler.email}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={2} className="px-4 py-6 text-center text-zinc-500">
                                        No bowlers are mapped to this league yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
        </AdminLayout>
    );
}