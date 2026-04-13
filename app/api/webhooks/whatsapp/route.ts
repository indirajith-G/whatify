import { NextResponse } from 'next/server';
import { processIncomingMessage, storeOutboundMessage } from '@/lib/services/enquiry';
import { sendWhatsAppMessage } from '@/lib/whatsapp/client';
import { sendDiscordNotification } from '@/lib/notifications/discord';

export async function POST(request: Request) {
    try {
        const formData = await request.formData();
        const data = Object.fromEntries(formData.entries());

        const from = data.From as string; // whatsapp:+1234567890
        const body = data.Body as string;
        const profileName = data.ProfileName as string;

        const phoneNumber = from.replace('whatsapp:', '');

        // 1. Process message through service
        const { enquiry, isFirstMessage } = await processIncomingMessage(phoneNumber, body, profileName);

        // 2. Handle auto-reply and notifications if first message
        if (isFirstMessage) {
            const autoReplyText = `Thank you for contacting us! We've received your message and will get back to you shortly. Our team typically responds within 24 hours.`;

            await sendWhatsAppMessage(from, autoReplyText);
            await storeOutboundMessage(enquiry!.id, autoReplyText);

            // Notify team via Discord
            await sendDiscordNotification({
                customerName: profileName || null,
                phoneNumber,
                message: body,
                enquiryId: enquiry!.id,
            });
        }

        return new NextResponse('OK', { status: 200 });
    } catch (error) {
        console.error('Webhook processing error:', error);
        return new NextResponse('Internal Server Error', { status: 500 });
    }
}
