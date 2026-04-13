export function formatPhoneForWhatsApp(phoneNumber: string): string {
    // Remove all non-numeric characters
    return phoneNumber.replace(/\D/g, '');
}

export function formatDisplayName(customerName?: string | null, phoneNumber?: string): string {
    if (customerName && customerName !== 'Unknown Sender') {
        return customerName;
    }
    return phoneNumber || 'Unknown Sender';
}
