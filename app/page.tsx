import Link from 'next/link';

export default function HomePage() {
    return (
        <div className="bg-white">
            <div className="relative isolate px-6 pt-24 lg:px-8">
                <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                            Turn WhatsApp messages into <span className="text-primary-600">Leads</span>
                        </h1>
                        <p className="mt-6 text-lg leading-8 text-gray-600">
                            Automatically capture, acknowledge, and track your WhatsApp enquiries. Never miss a potential customer again with our simple follow-up system.
                        </p>
                        <div className="mt-10 flex items-center justify-center gap-x-6">
                            <Link
                                href="/enquiries"
                                className="rounded-md bg-primary-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
                            >
                                Go to Dashboard
                            </Link>
                            <Link href="/settings" className="text-sm font-semibold leading-6 text-gray-900">
                                Configure Integration <span aria-hidden="true">→</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
