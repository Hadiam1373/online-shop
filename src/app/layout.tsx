import Header from '@/components/ui/shared/header/header';
import { cn } from '@/lib/utils';
import type { Metadata } from 'next';
import { Toaster } from 'sonner';
import { Providers } from '../providers';
import { absoluteSiteUrl, METADATA_BASE, SITE_URL } from '@/lib/seo';
import './globals.css';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
    metadataBase: METADATA_BASE,
    title: {
        default: 'ترموپارت | خرید قطعات پکیج و شوفاژ دیواری',
        template: '%s | ترموپارت',
    },
    description: 'مرجع خرید قطعات پکیج و شوفاژ دیواری؛ بررسی مشخصات فنی، سازگاری با مدل دستگاه و سفارش آنلاین قطعات.',
    applicationName: 'ترموپارت',
    category: 'فروشگاه قطعات پکیج و شوفاژ دیواری',
    icons: {
        icon: '/image/thermopart-logo-square.png',
        apple: '/image/thermopart-logo-square.png',
    },
    alternates: SITE_URL ? { canonical: absoluteSiteUrl('/') } : undefined,
    openGraph: {
        type: 'website',
        locale: 'fa_IR',
        siteName: 'ترموپارت',
        title: 'ترموپارت | خرید قطعات پکیج و شوفاژ دیواری',
        description: 'قطعات پکیج را با مشخصات فنی شفاف و راهنمای سازگاری با مدل دستگاه پیدا کنید.',
        ...(SITE_URL
            ? {
                  url: SITE_URL,
                  images: [{ url: '/image/thermopart-logo-square.png', width: 768, height: 768, alt: 'لوگوی ترموپارت' }],
              }
            : {}),
    },
    twitter: {
        card: 'summary_large_image',
        title: 'ترموپارت | خرید قطعات پکیج و شوفاژ دیواری',
        description: 'خرید و بررسی قطعات پکیج و شوفاژ دیواری از ترموپارت.',
        ...(SITE_URL ? { images: ['/image/thermopart-logo-square.png'] } : {}),
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
        },
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang='fa' dir='rtl' className={cn('h-full', 'antialiased', 'font-sans')}>
            <head>
                <link rel='preload' href='/shared/fonts/anjoman/Anjoman-Regular.ttf' as='font' type='font/ttf' crossOrigin='anonymous' />
                <link rel='preload' href='/shared/fonts/anjoman/Anjoman-Bold.ttf' as='font' type='font/ttf' crossOrigin='anonymous' />
            </head>
            <Providers>
                <body className='min-h-full pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0' dir='rtl'>
                    <Toaster />
                    {SITE_URL && (
                        <script
                            type='application/ld+json'
                            dangerouslySetInnerHTML={{
                                __html: JSON.stringify({
                                    '@context': 'https://schema.org',
                                    '@graph': [
                                        {
                                            '@type': 'Organization',
                                            '@id': `${SITE_URL}/#organization`,
                                            name: 'ترموپارت',
                                            url: SITE_URL,
                                        },
                                        {
                                            '@type': 'WebSite',
                                            '@id': `${SITE_URL}/#website`,
                                            name: 'ترموپارت',
                                            url: SITE_URL,
                                            inLanguage: 'fa-IR',
                                            publisher: { '@id': `${SITE_URL}/#organization` },
                                        },
                                    ],
                                }).replace(/</g, '\\u003c'),
                            }}
                        />
                    )}
                    {children}
                </body>
            </Providers>
        </html>
    );
}
