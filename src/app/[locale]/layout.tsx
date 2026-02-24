import type { Metadata } from "next";
import { Playfair_Display, Inter, El_Messiri, Tajawal } from "next/font/google";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { Navbar } from '@/components/Navbar';
import "../globals.css";

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-playfair-sys",
    display: "swap",
});

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter-sys",
    display: "swap",
});

const messiri = El_Messiri({
    subsets: ["arabic"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-messiri-sys",
    display: "swap",
});

const tajawal = Tajawal({
    subsets: ["arabic"],
    weight: ["400", "500", "700", "800"],
    variable: "--font-tajawal-sys",
    display: "swap",
});

export const metadata: Metadata = {
    title: "LUMINA ROASTERY | The Art of Extraction",
    description: "An ultra-premium artisanal coffee lab, roastery, and sensory cafe.",
};

export default async function LocaleLayout({
    children,
    params
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;

    if (!routing.locales.includes(locale as any)) {
        notFound();
    }

    const messages = await getMessages();
    const dir = locale === 'ar' ? 'rtl' : 'ltr';

    return (
        <html lang={locale} dir={dir} className={`
      ${playfair.variable} 
      ${inter.variable} 
      ${messiri.variable} 
      ${tajawal.variable}
    `}>
            <body className="antialiased">
                <NextIntlClientProvider messages={messages}>
                    <Navbar />
                    {children}
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
