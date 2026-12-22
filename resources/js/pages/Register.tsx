import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const form = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    function submit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post('/register');
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-12">
            <Head title="Create account" />

            <section className="w-full max-w-md rounded-xl border border-zinc-200 bg-white p-8 shadow-sm">
                <h1 className="text-2xl font-semibold text-zinc-900">Create account</h1>
                <p className="mt-2 text-sm text-zinc-600">
                    Sign up to get started.
                </p>

                <form onSubmit={submit} className="mt-8 space-y-5">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-zinc-800">
                            Name
                        </label>
                        <input
                            id="name"
                            type="text"
                            autoComplete="name"
                            required
                            value={form.data.name}
                            onChange={(event) => form.setData('name', event.target.value)}
                            className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900"
                        />
                        {form.errors.name && (
                            <p className="mt-1 text-sm text-red-600">{form.errors.name}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-zinc-800">
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            autoComplete="email"
                            required
                            value={form.data.email}
                            onChange={(event) => form.setData('email', event.target.value)}
                            className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900"
                        />
                        {form.errors.email && (
                            <p className="mt-1 text-sm text-red-600">{form.errors.email}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-zinc-800">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            autoComplete="new-password"
                            required
                            value={form.data.password}
                            onChange={(event) => form.setData('password', event.target.value)}
                            className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900"
                        />
                        {form.errors.password && (
                            <p className="mt-1 text-sm text-red-600">{form.errors.password}</p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="password_confirmation"
                            className="block text-sm font-medium text-zinc-800"
                        >
                            Confirm password
                        </label>
                        <input
                            id="password_confirmation"
                            type="password"
                            autoComplete="new-password"
                            required
                            value={form.data.password_confirmation}
                            onChange={(event) =>
                                form.setData('password_confirmation', event.target.value)
                            }
                            className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900"
                        />
                        {form.errors.password_confirmation && (
                            <p className="mt-1 text-sm text-red-600">
                                {form.errors.password_confirmation}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={form.processing}
                        className="w-full rounded-md bg-zinc-900 px-4 py-2 font-medium text-white hover:bg-zinc-700 disabled:opacity-50"
                    >
                        {form.processing ? 'Creating account…' : 'Create account'}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-zinc-600">
                    Already have an account?{' '}
                    <Link href="/login" className="font-medium text-zinc-900 underline">
                        Sign in
                    </Link>
                </p>
            </section>
        </main>
    );
}