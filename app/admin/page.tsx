import { query } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type Contact = {
  id: number;
  name: string;
  email: string;
  message: string;
  created_at: string;
};

// Simple shared-secret gate: open /admin?key=<ADMIN_KEY>
export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ key?: string }>;
}) {
  const { key } = await searchParams;
  const expected = process.env.ADMIN_KEY ?? 'changeme';

  if (key !== expected) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded-lg shadow text-center">
          <h1 className="text-2xl font-bold text-primary mb-2">Admin Access</h1>
          <p className="text-gray-600">Add <code>?key=YOUR_ADMIN_KEY</code> to the URL to view submissions.</p>
        </div>
      </main>
    );
  }

  let rows: Contact[] = [];
  let error = '';
  try {
    rows = await query<Contact>(
      'SELECT id, name, email, message, created_at FROM contacts ORDER BY created_at DESC',
    );
  } catch (e: any) {
    error = e.message;
  }

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-primary mb-2">Contact Submissions</h1>
        <p className="text-gray-600 mb-8">{rows.length} message{rows.length === 1 ? '' : 's'} received</p>

        {error && (
          <div className="bg-red-50 text-red-700 p-4 rounded mb-6">Database error: {error}</div>
        )}

        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-primary text-white">
              <tr>
                <th className="p-4">ID</th>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Message</th>
                <th className="p-4">Received</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-gray-100 hover:bg-gray-50">
                  <td className="p-4 text-gray-500">{r.id}</td>
                  <td className="p-4 font-medium text-primary">{r.name}</td>
                  <td className="p-4 text-gray-700">{r.email}</td>
                  <td className="p-4 text-gray-700 max-w-md">{r.message}</td>
                  <td className="p-4 text-gray-500 whitespace-nowrap">
                    {new Date(r.created_at).toLocaleString()}
                  </td>
                </tr>
              ))}
              {rows.length === 0 && !error && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-400">No submissions yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
