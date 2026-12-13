'use client';

import { useParams } from 'next/navigation';
import Header from '@/components/ui/shared/header/header';
import { InquiryStatusCard } from '@/components/quote/inquiry-status-card';
import { Typography } from '@/components/ui/typography';

export default function InquiryStatusPage() {
    const { shortCode } = useParams<{ shortCode: string }>();

    return (
        <>
            <Header />
            <main className='mx-auto min-h-[70vh] w-full max-w-3xl px-4 py-10 sm:px-6'>
                <Typography as='h1' variant='h6' weight='bold'>پیگیری استعلام قیمت</Typography>
                <Typography variant='body2' className='mb-6 mt-2 text-muted-foreground'>
                    وضعیت درخواست شما به‌صورت خودکار بررسی می‌شود.
                </Typography>
                <InquiryStatusCard shortCode={shortCode} />
            </main>
        </>
    );
}
