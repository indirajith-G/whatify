export async function sendDiscordNotification(payload: {
    customerName?: string | null;
    phoneNumber: string;
    message: string;
    enquiryId: string;
}) {
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
    if (!webhookUrl || webhookUrl.includes('...')) {
        console.warn('Discord Webhook URL not configured');
        return;
    }

    const dashboardUrl = `${process.env.NEXTAUTH_URL}/enquiries/${payload.enquiryId}`;

    const embed = {
        title: "🔔 New Lead Enquiry",
        color: 5814783, // Nice purple color
        fields: [
            { name: "Customer", value: payload.customerName || "Unknown Sender", inline: true },
            { name: "Phone", value: payload.phoneNumber, inline: true },
            { name: "Message", value: payload.message.substring(0, 1024) },
        ],
        url: dashboardUrl,
        footer: { text: "Whatify Lead Management" },
        timestamp: new Date().toISOString(),
    };

    try {
        await fetch(webhookUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ embeds: [embed] }),
        });
    } catch (error) {
        console.error("Error sending Discord notification:", error);
    }
}
