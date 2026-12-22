import { Head, Link, useForm } from '@inertiajs/react';

export default function Login() {
    const form = useForm({
        email: '',
        password: '',
        remember: false,
    });

    function submit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post('/login');
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-12">
            <Head title="Sign in" />

            <section className="w-full max-w-md rounded-xl border border-zinc-200 bg-white p-8 shadow-sm">
                <h1 className="text-2xl font-semibold text-zinc-900">Sign in</h1>
                <p className="mt-2 text-sm text-zinc-600">
                    Welcome back.
                </p>

                <form onSubmit={submit} className="mt-8 space-y-5">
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
                            autoComplete="current-password"
                            required
                            value={form.data.password}
                            onChange={(event) => form.setData('password', event.target.value)}
                            className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900"
                        />
                        {form.errors.password && (
                            <p className="mt-1 text-sm text-red-600">{form.errors.password}</p>
                        )}
                    </div>

                    <label className="flex items-center gap-2 text-sm text-zinc-700">
                        <input
                            type="checkbox"
                            checked={form.data.remember}
                            onChange={(event) => form.setData('remember', event.target.checked)}
                            className="size-4 rounded border-zinc-300"
                        />
                        Remember me
                    </label>

                    <button
                        type="submit"
                        disabled={form.processing}
                        className="w-full rounded-md bg-zinc-900 px-4 py-2 font-medium text-white hover:bg-zinc-700 disabled:opacity-50"
                    >
                        {form.processing ? 'Signing in…' : 'Sign in'}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-zinc-600">
                    Don’t have an account?{' '}
                    <Link href="/register" className="font-medium text-zinc-900 underline">
                        Create one
                    </Link>
                </p>
            </section>
        </main>
    );
}