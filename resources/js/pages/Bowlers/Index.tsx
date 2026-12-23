import { useState } from 'react';
import { useForm } from '@inertiajs/react';
import AdminLayout from '../../layouts/AdminLayout';

interface Bowler {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
}

interface Props {
    bowlers: Bowler[];
}

export default function Index({ bowlers }: Props) {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const form = useForm({
        first_name: '',
        last_name: '',
        email: '',
    });

    function closeAddModal() {
        form.resetAndClearErrors();
        setIsAddModalOpen(false);
    }

    function submit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post('/bowlers', {
            onSuccess: () => {
                form.resetAndClearErrors();
                setIsAddModalOpen(false);
            },
        });
    }

    return (
        <AdminLayout activeTab="bowlers">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h2 className="text-xl font-semibold">Bowlers</h2>
                    <p className="mt-2 text-zinc-600">Manage the bowlers in the system.</p>
                </div>
                <button
                    type="button"
                    onClick={() => setIsAddModalOpen(true)}
                    className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700"
                >
                    Add bowler
                </button>
            </div>

            <div className="mt-6 overflow-x-auto rounded-lg border border-zinc-200 bg-white">
                <table className="w-full text-left text-sm">
                    <caption className="sr-only">Bowlers</caption>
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
                                    No bowlers yet.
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
                        aria-labelledby="add-bowler-title"
                        className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
                    >
                        <h2 id="add-bowler-title" className="text-xl font-semibold">
                            Add bowler
                        </h2>

                        <form onSubmit={submit} className="mt-5 space-y-4">
                            <div>
                                <label htmlFor="bowler-first-name" className="block text-sm font-medium text-zinc-800">
                                    First name
                                </label>
                                <input
                                    id="bowler-first-name"
                                    type="text"
                                    required
                                    maxLength={255}
                                    autoFocus
                                    autoComplete="given-name"
                                    value={form.data.first_name}
                                    onChange={(event) => form.setData('first_name', event.target.value)}
                                    className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900"
                                />
                                {form.errors.first_name && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.first_name}</p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="bowler-last-name" className="block text-sm font-medium text-zinc-800">
                                    Last name
                                </label>
                                <input
                                    id="bowler-last-name"
                                    type="text"
                                    required
                                    maxLength={255}
                                    autoComplete="family-name"
                                    value={form.data.last_name}
                                    onChange={(event) => form.setData('last_name', event.target.value)}
                                    className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900"
                                />
                                {form.errors.last_name && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.last_name}</p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="bowler-email" className="block text-sm font-medium text-zinc-800">
                                    Email
                                </label>
                                <input
                                    id="bowler-email"
                                    type="email"
                                    required
                                    maxLength={255}
                                    autoComplete="email"
                                    value={form.data.email}
                                    onChange={(event) => form.setData('email', event.target.value)}
                                    className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900"
                                />
                                {form.errors.email && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.email}</p>
                                )}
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
                                    {form.processing ? 'Adding…' : 'Add bowler'}
                                </button>
                            </div>
                        </form>
                    </section>
                </div>
            )}
        </AdminLayout>
    );
}