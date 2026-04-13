import twilio from 'twilio';

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromNumber = process.env.TWILIO_WHATSAPP_NUMBER;

const client = twilio(accountSid, authToken);

export async function sendWhatsAppMessage(to: string, message: string) {
    try {
        const response = await client.messages.create({
            body: message,
            from: fromNumber, // e.g., 'whatsapp:+14155238886'
            to: to.startsWith('whatsapp:') ? to : `whatsapp:${to}`,
        });
        return { success: true, sid: response.sid };
    } catch (error) {
        console.error('Error sending WhatsApp message:', error);
        return { success: false, error };
    }
}
