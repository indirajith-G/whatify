import { NextResponse } from 'next/server';
import { getEnquiryById, updateEnquiryStatus } from '@/lib/services/enquiry';

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { status, assignedTo, assignedToName } = body;

        const updatedEnquiry = await updateEnquiryStatus(id, status, assignedTo, assignedToName);
        return NextResponse.json({
            data: {
                enquiries: {
                    update: updatedEnquiry
                }
            }
        });
    } catch (error: any) {
        console.error('Error updating enquiry:', error);
        const status = error.message === 'Enquiry not found' ? 404 : 500;
        return NextResponse.json({
            errors: [{ message: error.message || 'Internal Server Error', code: status }]
        }, { status });
    }
}

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const enquiry = await getEnquiryById(id);

        if (!enquiry) {
            return NextResponse.json({
                errors: [{ message: 'Enquiry not found', code: 404 }]
            }, { status: 404 });
        }

        return NextResponse.json({
            data: {
                enquiries: {
                    get: enquiry
                }
            }
        });
    } catch (error) {
        console.error('Error fetching enquiry:', error);
        return NextResponse.json({
            errors: [{ message: 'Internal Server Error', code: 500 }]
        }, { status: 500 });
    }
}
