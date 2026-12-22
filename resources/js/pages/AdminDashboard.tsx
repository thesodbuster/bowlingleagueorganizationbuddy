import AdminLayout from '../layouts/AdminLayout';

export default function AdminDashboard() {
    return (
        <AdminLayout activeTab="dashboard">
            <h2 className="text-xl font-semibold">Dashboard</h2>
            <p className="mt-2 text-zinc-600">Welcome to the admin area.</p>
        </AdminLayout>
    );
}