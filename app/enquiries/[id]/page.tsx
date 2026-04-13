import { EnquiryActions } from '@/components/enquiries/enquiry-actions';
import { getEnquiryById } from '@/lib/services/enquiry';
import { notFound } from 'next/navigation';
import { formatDistanceToNow, format } from 'date-fns';
import Link from 'next/link';

export default async function EnquiryDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const enquiry = await getEnquiryById(id);

    if (!enquiry) {
        notFound();
    }

    return (
        <div className="py-10 bg-gray-50 min-h-screen">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <Link href="/enquiries" className="text-gray-500 hover:text-gray-700 transition">
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">{enquiry.customerName || enquiry.phoneNumber}</h1>
                            <p className="text-sm text-gray-500">{enquiry.phoneNumber}</p>
                        </div>
                    </div>
                    <EnquiryActions
                        id={enquiry.id}
                        status={enquiry.status}
                        phoneNumber={enquiry.phoneNumber}
                    />
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    {/* Main Conversation Area */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white shadow sm:rounded-lg overflow-hidden">
                            <div className="px-4 py-5 sm:px-6 border-b border-gray-200 bg-gray-50">
                                <h3 className="text-base font-semibold leading-6 text-gray-900">Conversation History</h3>
                            </div>
                            <div className="px-4 py-6 sm:px-6 space-y-8 bg-gray-50 max-h-[600px] overflow-y-auto overflow-x-hidden">
                                {enquiry.messages.map((message) => (
                                    <div key={message.id} className={`flex ${message.direction === 'inbound' ? 'justify-start' : 'justify-end'}`}>
                                        <div className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm shadow-sm ${message.direction === 'inbound'
                                            ? 'bg-white text-gray-900'
                                            : 'bg-primary-600 text-white'
                                            }`}>
                                            <p className="whitespace-pre-wrap">{message.content}</p>
                                            <p className={`mt-1 text-[10px] ${message.direction === 'inbound' ? 'text-gray-400' : 'text-primary-200'}`}>
                                                {format(new Date(message.timestamp), 'h:mm a')}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Area: Details & Activity */}
                    <div className="space-y-6">
                        <div className="bg-white shadow sm:rounded-lg">
                            <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
                                <h3 className="text-base font-semibold leading-6 text-gray-900">Enquiry Details</h3>
                            </div>
                            <div className="px-4 py-5 sm:p-6 space-y-4">
                                <div>
                                    <dt className="text-sm font-medium text-gray-500">Status</dt>
                                    <dd className="mt-1">
                                        <span className="inline-flex items-center rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-800">
                                            {enquiry.status.toUpperCase()}
                                        </span>
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm font-medium text-gray-500">First Message Date</dt>
                                    <dd className="mt-1 text-sm text-gray-900">{format(new Date(enquiry.timestamp), 'PPP p')}</dd>
                                </div>
                                <div>
                                    <dt className="text-sm font-medium text-gray-500">Assigned To</dt>
                                    <dd className="mt-1 text-sm text-gray-900">{enquiry.assignedToName || 'Unassigned'}</dd>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white shadow sm:rounded-lg">
                            <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
                                <h3 className="text-base font-semibold leading-6 text-gray-900">Activity Log</h3>
                            </div>
                            <div className="px-4 py-6 sm:px-6">
                                <ul role="list" className="-mb-8">
                                    {enquiry.activities.map((activity, idx) => (
                                        <li key={activity.id}>
                                            <div className="relative pb-8">
                                                {idx !== enquiry.activities.length - 1 ? (
                                                    <span className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-gray-200" aria-hidden="true" />
                                                ) : null}
                                                <div className="relative flex space-x-3">
                                                    <div>
                                                        <span className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center ring-8 ring-white">
                                                            <svg className="h-5 w-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
                                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                                            </svg>
                                                        </span>
                                                    </div>
                                                    <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                                                        <div>
                                                            <p className="text-sm text-gray-500">{activity.description}</p>
                                                        </div>
                                                        <div className="whitespace-nowrap text-right text-xs text-gray-400">
                                                            {formatDistanceToNow(new Date(activity.timestamp))} ago
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
