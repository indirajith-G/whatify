const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    console.log('Seeding test data...');

    const enquiry = await prisma.enquiry.create({
        data: {
            customerName: 'Prisma Test User',
            phoneNumber: '+14155550123',
            firstMessage: 'Hi, I saw your product and I am interested in a demo next week!',
            status: 'new',
            messages: {
                create: [
                    {
                        direction: 'inbound',
                        content: 'Hi, I saw your product and I am interested in a demo next week!',
                        timestamp: new Date(Date.now() - 3600000), // 1 hour ago
                    },
                    {
                        direction: 'outbound',
                        content: "Thank you for contacting us! We've received your message and will get back to you shortly. Our team typically responds within 24 hours.",
                        timestamp: new Date(Date.now() - 3590000), // 59 mins ago
                    }
                ],
            },
            activities: {
                create: [
                    {
                        type: 'message',
                        description: 'Incoming WhatsApp message',
                        timestamp: new Date(Date.now() - 3600000),
                    },
                    {
                        type: 'activity',
                        description: 'Auto-reply sent',
                        timestamp: new Date(Date.now() - 3590000),
                    }
                ],
            },
        },
    });

    console.log(`Created enquiry with ID: ${enquiry.id}`);
    console.log('Seed completed successfully!');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
