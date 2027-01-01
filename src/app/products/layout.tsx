import type { Metadata } from 'next';
import Header from '@/components/ui/shared/header/header';
import { absoluteSiteUrl, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
    title: { default: 'خرید قطعات پکیج و شوفاژ دیواری', template: '%s | پکیجان' },
    description:
        'خرید آنلاین قطعات پکیج و شوفاژ دیواری؛ مشخصات فنی، قیمت و موجودی قطعات را بررسی و انتخاب کنید.',
    ...(SITE_URL ? { alternates: { canonical: absoluteSiteUrl('/products') } } : {}),
    openGraph: {
        type: 'website',
        title: 'خرید آنلاین قطعات پکیج | پکیجان',
        description: 'انواع قطعات پکیج و شوفاژ دیواری را در فروشگاه پکیجان بررسی کنید.',
    },
};

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            <Header />
            <main id='main-content'>{children}</main>
        </div>
    );
}
