import React from 'react';

interface League {
  id: number;
  name: string;
  sport: string;
  season: string;
  teams: number;
  status: 'Active' | 'Draft' | 'Completed';
}

const leagues: League[] = [
  { id: 1, name: 'Premier League', sport: 'Football', season: '2025/26', teams: 20, status: 'Active' },
  { id: 2, name: 'Hoops League', sport: 'Basketball', season: '2025', teams: 12, status: 'Draft' },
  { id: 3, name: 'Champions League', sport: 'Football', season: '2024/25', teams: 32, status: 'Completed' },
];

export default function LeagueManager(): React.ReactElement {
  return (
    <main className="p-6">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">League Manager</h1>
          <p className="mt-1 text-sm text-gray-500">View and manage leagues</p>
        </div>
        <button
          type="button"
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Add League
        </button>
      </header>

      <section className="overflow-hidden rounded-lg border border-gray-200 bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {['League', 'Sport', 'Season', 'Teams', 'Status'].map((heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {leagues.map((league) => (
                <tr key={league.id} className="hover:bg-gray-50">
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
                    {league.name}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">{league.sport}</td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">{league.season}</td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">{league.teams}</td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                        league.status === 'Active'
                          ? 'bg-green-100 text-green-700'
                          : league.status === 'Draft'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {league.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
