import { NextResponse } from 'next/server';
import { getEnquiries } from '@/lib/services/enquiry';

export async function GET() {
    try {
        const enquiries = await getEnquiries();
        return NextResponse.json({
            data: {
                enquiries: {
                    list: enquiries
                }
            }
        });
    } catch (error) {
        console.error('Error fetching enquiries:', error);
        return NextResponse.json({
            errors: [{ message: 'Internal Server Error', code: 500 }]
        }, { status: 500 });
    }
}
