import { getEnquiries } from '@/lib/services/enquiry';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';

function StatusBadge({ status }: { status: string }) {
    const colors: Record<string, string> = {
        new: 'bg-blue-100 text-blue-800',
        following_up: 'bg-yellow-100 text-yellow-800',
        contacted: 'bg-purple-100 text-purple-800',
        closed: 'bg-gray-100 text-gray-800',
    };

    const labels: Record<string, string> = {
        new: 'New',
        following_up: 'Following Up',
        contacted: 'Contacted',
        closed: 'Closed',
    };

    return (
        <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${colors[status] || 'bg-gray-100'}`}>
            {labels[status] || status}
        </span>
    );
}

export default async function EnquiriesDashboard() {
    const enquiries = await getEnquiries();

    return (
        <div className="py-10">
            <header>
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="md:flex md:items-center md:justify-between">
                        <div className="min-w-0 flex-1">
                            <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
                                Enquiries
                            </h2>
                        </div>
                        <div className="mt-4 flex md:ml-4 md:mt-0">
                            <Link
                                href="/settings"
                                className="inline-flex items-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 transition"
                            >
                                Setup Webhook
                            </Link>
                        </div>
                    </div>
                </div>
            </header>
            <main>
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8 space-y-8 mt-8">
                    <div className="bg-white px-4 py-8 shadow sm:rounded-lg sm:px-10">
                        {enquiries.length === 0 ? (
                            <div className="text-center py-12">
                                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                </svg>
                                <h3 className="mt-2 text-sm font-semibold text-gray-900">No enquiries yet</h3>
                                <p className="mt-1 text-sm text-gray-600">Once you connect your WhatsApp webhook, enquiries will appear here.</p>
                                <div className="mt-6">
                                    <Link
                                        href="/settings"
                                        className="inline-flex items-center rounded-md bg-primary-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 transition"
                                    >
                                        Setup Integration
                                    </Link>
                                </div>
                            </div>
                        ) : (
                            <div className="flow-root">
                                <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                                    <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                                        <table className="min-w-full divide-y divide-gray-300">
                                            <thead>
                                                <tr>
                                                    <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-0">Customer</th>
                                                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Last Message</th>
                                                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Status</th>
                                                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Time</th>
                                                    <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-0">
                                                        <span className="sr-only">Actions</span>
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-200">
                                                {enquiries.map((enquiry) => (
                                                    <tr key={enquiry.id} className="hover:bg-gray-50 transition-colors cursor-pointer group">
                                                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm sm:pl-0">
                                                            <div className="flex items-center">
                                                                <div className="h-8 w-8 flex-shrink-0 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold">
                                                                    {(enquiry.customerName || enquiry.phoneNumber).charAt(0).toUpperCase()}
                                                                </div>
                                                                <div className="ml-4">
                                                                    <div className="font-medium text-gray-900">{enquiry.customerName || 'Unknown Sender'}</div>
                                                                    <div className="text-gray-500">{enquiry.phoneNumber}</div>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="px-3 py-4 text-sm text-gray-500 max-w-xs truncate">
                                                            {enquiry.messages[0]?.content || enquiry.firstMessage}
                                                        </td>
                                                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                                            <StatusBadge status={enquiry.status} />
                                                        </td>
                                                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                                            {formatDistanceToNow(new Date(enquiry.timestamp), { addSuffix: true })}
                                                        </td>
                                                        <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-0">
                                                            <Link href={`/enquiries/${enquiry.id}`} className="text-primary-600 hover:text-primary-900">
                                                                View<span className="sr-only">, {enquiry.customerName}</span>
                                                            </Link>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
