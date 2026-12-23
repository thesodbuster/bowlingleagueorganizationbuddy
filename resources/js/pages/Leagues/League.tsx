import { useState } from 'react';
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

interface Team {
    id: number;
    name: string;
    bowlers: Bowler[];
}

interface Props {
    league: League;
    bowlers: Bowler[];
    available_bowlers: Bowler[];
    teams: Team[];
}

export default function LeaguePage({ league, bowlers, available_bowlers, teams }: Props) {
    const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
    const [editingTeam, setEditingTeam] = useState<Team | null>(null);
    const bowlerForm = useForm({ bowler_id: '', team_id: '' });
    const teamForm = useForm({ name: '' });
    const assignedBowlerIds = new Set(bowlers.map((bowler) => bowler.id));
    const unassignedBowlers = available_bowlers.filter((bowler) => !assignedBowlerIds.has(bowler.id));
    const bowlerTeamNames = new Map<number, string>();
    teams.forEach((team) => {
        team.bowlers.forEach((bowler) => bowlerTeamNames.set(bowler.id, team.name));
    });

    function openAddTeamModal() {
        setEditingTeam(null);
        teamForm.resetAndClearErrors();
        setIsTeamModalOpen(true);
    }

    function openEditTeamModal(team: Team) {
        setEditingTeam(team);
        teamForm.resetAndClearErrors();
        teamForm.setData('name', team.name);
        setIsTeamModalOpen(true);
    }

    function closeTeamModal() {
        teamForm.resetAndClearErrors();
        setEditingTeam(null);
        setIsTeamModalOpen(false);
    }

    function submitTeam(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const options = {
            onSuccess: () => closeTeamModal(),
        };
        if (editingTeam) {
            teamForm.put(`/leagues/${league.id}/teams/${editingTeam.id}`, options);
        } else {
            teamForm.post(`/leagues/${league.id}/teams`, options);
        }
    }

    function submitBowler(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        bowlerForm.post(`/leagues/${league.id}/bowlers`, {
            onSuccess: () => bowlerForm.reset(),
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
                        <h2 className="text-xl font-semibold">Teams</h2>
                        <p className="mt-1 text-zinc-600">Manage up to 8 teams for this league.</p>
                    </div>
                    {teams.length < 8 ? (
                        <button
                            type="button"
                            onClick={openAddTeamModal}
                            className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700"
                        >
                            Add team
                        </button>
                    ) : (
                        <p className="text-sm text-zinc-500">Maximum of 8 teams reached.</p>
                    )}
                </div>

                <div className="mt-5 overflow-x-auto rounded-lg border border-zinc-200 bg-white">
                    <table className="w-full text-left text-sm">
                        <caption className="sr-only">Teams in {league.name}</caption>
                        <thead className="bg-zinc-100 text-xs uppercase text-zinc-600">
                            <tr>
                                <th scope="col" className="px-4 py-3">
                                    Team
                                </th>
                                <th scope="col" className="px-4 py-3">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-200">
                            {teams.length > 0 ? (
                                teams.map((team) => (
                                    <tr key={team.id}>
                                        <td className="px-4 py-3">{team.name}</td>
                                        <td className="px-4 py-3">
                                            <button
                                                type="button"
                                                onClick={() => openEditTeamModal(team)}
                                                className="font-medium text-zinc-700 hover:underline"
                                            >
                                                Edit
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={2} className="px-4 py-6 text-center text-zinc-500">
                                        No teams yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="mt-8">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h2 className="text-xl font-semibold">Bowlers</h2>
                        <p className="mt-1 text-zinc-600">Bowlers mapped to this league.</p>
                    </div>

                    {teams.length > 0 && unassignedBowlers.length > 0 ? (
                        <form onSubmit={submitBowler} className="flex flex-wrap items-end gap-3">
                            <div>
                                <label htmlFor="league-bowler" className="block text-sm font-medium text-zinc-800">
                                    Add an existing bowler
                                </label>
                                <select
                                    id="league-bowler"
                                    required
                                    value={bowlerForm.data.bowler_id}
                                    onChange={(event) => bowlerForm.setData('bowler_id', event.target.value)}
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
                                {bowlerForm.errors.bowler_id && (
                                    <p className="mt-1 text-sm text-red-600">{bowlerForm.errors.bowler_id}</p>
                                )}
                            </div>
                            <div>
                                <label htmlFor="league-team" className="block text-sm font-medium text-zinc-800">
                                    Assign to team
                                </label>
                                <select
                                    id="league-team"
                                    required
                                    value={bowlerForm.data.team_id}
                                    onChange={(event) => bowlerForm.setData('team_id', event.target.value)}
                                    className="mt-1 min-w-56 rounded-md border border-zinc-300 px-3 py-2 text-zinc-900"
                                >
                                    <option value="" disabled>
                                        Select a team
                                    </option>
                                    {teams.map((team) => (
                                        <option key={team.id} value={team.id}>
                                            {team.name}
                                        </option>
                                    ))}
                                </select>
                                {bowlerForm.errors.team_id && (
                                    <p className="mt-1 text-sm text-red-600">{bowlerForm.errors.team_id}</p>
                                )}
                            </div>
                            <button
                                type="submit"
                                disabled={bowlerForm.processing}
                                className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-50"
                            >
                                {bowlerForm.processing ? 'Adding…' : 'Add bowler'}
                            </button>
                        </form>
                    ) : (
                        <p className="text-sm text-zinc-500">
                            {teams.length === 0
                                ? 'Add a team before assigning bowlers to this league.'
                                : available_bowlers.length === 0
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
                                <th scope="col" className="px-4 py-3">
                                    Name
                                </th>
                                <th scope="col" className="px-4 py-3">
                                    Email
                                </th>
                                <th scope="col" className="px-4 py-3">
                                    Team
                                </th>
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
                                        <td className="px-4 py-3">{bowlerTeamNames.get(bowler.id) ?? 'Unassigned'}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={3} className="px-4 py-6 text-center text-zinc-500">
                                        No bowlers are mapped to this league yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {isTeamModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6">
                    <section
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="team-modal-title"
                        className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
                    >
                        <h2 id="team-modal-title" className="text-xl font-semibold">
                            {editingTeam ? 'Edit team' : 'Add team'}
                        </h2>

                        <form onSubmit={submitTeam} className="mt-5 space-y-4">
                            <div>
                                <label htmlFor="team-name" className="block text-sm font-medium text-zinc-800">
                                    Team name
                                </label>
                                <input
                                    id="team-name"
                                    type="text"
                                    required
                                    maxLength={255}
                                    autoFocus
                                    value={teamForm.data.name}
                                    onChange={(event) => teamForm.setData('name', event.target.value)}
                                    className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900"
                                />
                                {teamForm.errors.name && (
                                    <p className="mt-1 text-sm text-red-600">{teamForm.errors.name}</p>
                                )}
                            </div>

                            <div className="flex justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={closeTeamModal}
                                    className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={teamForm.processing}
                                    className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-50"
                                >
                                    {teamForm.processing ? 'Saving…' : editingTeam ? 'Save team' : 'Add team'}
                                </button>
                            </div>
                        </form>
                    </section>
                </div>
            )}
        </AdminLayout>
    );
}
