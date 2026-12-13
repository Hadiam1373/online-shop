'use client';

import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Typography } from '@/components/ui/typography';
import { InquiryStatusCard } from './inquiry-status-card';

export const BasketInquiryStatus = () => {
    const searchParams = useSearchParams();
    const codes = (searchParams.get('codes') ?? '')
        .split(',')
        .filter(code => /^[A-Fa-f\d]{8}$/.test(code))
        .slice(0, 50);
    const failedCount = Number(searchParams.get('failed') ?? 0);

    return (
        <main className='mx-auto min-h-[70vh] w-full max-w-3xl px-4 py-10 sm:px-6'>
            <Typography as='h1' variant='h6' weight='bold'>پیگیری استعلام‌های سبد خرید</Typography>
            <Typography variant='body2' className='mb-6 mt-2 text-muted-foreground'>
                بعد از اعلام قیمت، لینک پرداخت همان کالا در همین صفحه نمایش داده می‌شود و به شمارهٔ همراهتان هم پیامک خواهد شد.
            </Typography>
            {failedCount > 0 && (
                <Card role='alert' className='mb-4 border border-amber-500/40 p-4'>
                    <Typography>ثبت {failedCount.toLocaleString('fa-IR')} استعلام ناموفق بود. استعلام‌های ثبت‌شده در زیر قابل پیگیری هستند.</Typography>
                </Card>
            )}
            {codes.length > 0 ? (
                <div className='flex flex-col gap-4'>
                    {codes.map((code, index) => <InquiryStatusCard key={code} shortCode={code} index={index + 1} />)}
                </div>
            ) : (
                <Card className='mt-6 gap-4 p-5'>
                    <Typography>کدهای پیگیری در این صفحه پیدا نشدند.</Typography>
                    <Button asChild><a href='/cart'>بازگشت به سبد خرید</a></Button>
                </Card>
            )}
        </main>
    );
};
