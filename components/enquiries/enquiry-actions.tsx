'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface EnquiryActionsProps {
    id: string;
    status: string;
    phoneNumber: string;
}

export function EnquiryActions({ id, status, phoneNumber }: EnquiryActionsProps) {
    const router = useRouter();
    const [isUpdating, setIsUpdating] = useState(false);

    const handleFollowUp = async () => {
        setIsUpdating(true);
        try {
            const response = await fetch(`/api/enquiries/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: 'following_up' }),
            });

            if (response.ok) {
                const result = await response.json();
                console.log('Update successful:', result.data?.enquiries?.update);
                router.refresh();
            } else {
                const data = await response.json();
                alert(data.errors?.[0]?.message || 'Failed to update enquiry');
            }
        } catch (error) {
            console.error('Error updating status:', error);
            alert('An error occurred while updating status');
        } finally {
            setIsUpdating(false);
        }
    };

    return (
        <div className="flex gap-3">
            <button
                onClick={handleFollowUp}
                disabled={isUpdating || status === 'following_up'}
                className="inline-flex items-center rounded-md bg-primary-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {status === 'following_up' ? 'Following Up' : (isUpdating ? 'Updating...' : 'Mark as Following Up')}
            </button>
            <a
                href={`https://wa.me/${phoneNumber.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 transition"
            >
                WhatsApp Message
            </a>
            <a
                href={`tel:${phoneNumber}`}
                className="inline-flex items-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 transition"
            >
                Call Customer
            </a>
        </div>
    );
}
