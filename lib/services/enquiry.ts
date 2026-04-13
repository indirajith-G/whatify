import prisma from '../prisma';

export async function getEnquiries() {
    return await prisma.enquiry.findMany({
        orderBy: { timestamp: 'desc' },
        include: {
            messages: {
                orderBy: { timestamp: 'desc' },
                take: 1,
            },
        },
        take: 50,
    });
}

export async function getEnquiryById(id: string) {
    return await prisma.enquiry.findUnique({
        where: { id },
        include: {
            messages: { orderBy: { timestamp: 'asc' } },
            activities: { orderBy: { timestamp: 'desc' } },
        },
    });
}

export async function updateEnquiryStatus(id: string, status: string, assignedTo?: string, assignedToName?: string) {
    const currentEnquiry = await prisma.enquiry.findUnique({ where: { id } });
    if (!currentEnquiry) throw new Error('Enquiry not found');

    const updated = await prisma.enquiry.update({
        where: { id },
        data: {
            status: status || currentEnquiry.status,
            assignedTo: assignedTo || currentEnquiry.assignedTo,
            assignedToName: assignedToName || currentEnquiry.assignedToName,
            assignedAt: (assignedTo && !currentEnquiry.assignedTo) ? new Date() : currentEnquiry.assignedAt,
        },
    });

    // Log activity
    let description = '';
    if (status && status !== currentEnquiry.status) {
        description = `Status changed from ${currentEnquiry.status} to ${status}`;
    } else if (assignedTo && assignedTo !== currentEnquiry.assignedTo) {
        description = `Assigned to ${assignedToName || assignedTo}`;
    }

    if (description) {
        await prisma.activity.create({
            data: {
                enquiryId: id,
                type: status ? 'status_change' : 'assignment',
                description,
            },
        });
    }

    return updated;
}

export async function processIncomingMessage(phoneNumber: string, content: string, profileName?: string) {
    // 1. Find or create enquiry
    let enquiry = await prisma.enquiry.findFirst({
        where: { phoneNumber },
        orderBy: { timestamp: 'desc' },
    });

    const isFirstMessage = !enquiry;

    if (isFirstMessage) {
        enquiry = await prisma.enquiry.create({
            data: {
                customerName: profileName || null,
                phoneNumber,
                firstMessage: content,
                status: 'new',
            },
        });
    }

    // 2. Store message
    await prisma.message.create({
        data: {
            enquiryId: enquiry!.id,
            direction: 'inbound',
            content,
        },
    });

    // 3. Create activity record
    await prisma.activity.create({
        data: {
            enquiryId: enquiry!.id,
            type: 'message',
            description: `Incoming WhatsApp message`,
        },
    });

    return { enquiry, isFirstMessage };
}

export async function storeOutboundMessage(enquiryId: string, content: string) {
    return await prisma.message.create({
        data: {
            enquiryId,
            direction: 'outbound',
            content,
        },
    });
}
