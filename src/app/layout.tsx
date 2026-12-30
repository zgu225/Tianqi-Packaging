import type { Metadata } from "next";

import "./globals.css";



export const metadata: Metadata = {
    title: "Tianqi Packaging 天奇包装 | Custom Paper Boxes, Card Decks & Stationery",
    description: "Tianqi Packaging 天奇包装 specializes in high-end custom paper packaging, including paper boxes, card decks, stationery, and sustainable retail packaging solutions.",
};

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransitionWrapper from "@/components/PageTransitionWrapper";
import { LanguageProvider } from "@/context/LanguageContext";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>
                <LanguageProvider>
                    <Navbar />
                    <PageTransitionWrapper>
                        {children}
                    </PageTransitionWrapper>
                    <Footer />
                </LanguageProvider>
            </body>
        </html>
    );
}
