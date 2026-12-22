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
    return (
        <AdminLayout activeTab="bowlers">
            <h2 className="text-xl font-semibold">Bowlers</h2>
            <p className="mt-2 text-zinc-600">Manage the bowlers in the system.</p>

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
        </AdminLayout>
    );
}