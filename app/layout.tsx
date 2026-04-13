import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Whatify - Lead Intake & Follow-up",
    description: "Capture and manage WhatsApp leads effectively",
};

import { Navigation } from "@/components/layout/navigation";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="h-full bg-gray-50">
            <body className={`${inter.className} h-full`}>
                <div className="min-h-full pt-16">
                    <Navigation />
                    {children}
                </div>
            </body>
        </html>
    );
}
