'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { getInquiryStatus } from '@/lib/api/quote-service';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Typography } from '@/components/ui/typography';

const statusLabels = {
    PENDING: 'در انتظار اعلام قیمت فروشنده',
    QUOTED: 'قیمت آماده است',
    PAID: 'پرداخت انجام شده است',
    EXPIRED: 'مهلت پیش‌فاکتور به پایان رسیده است',
    CANCELLED: 'این استعلام لغو شده است',
} as const;

export const InquiryStatusCard = ({ shortCode, index }: { shortCode: string; index?: number }) => {
    const inquiry = useQuery({
        queryKey: ['quote-inquiry-status', shortCode],
        queryFn: () => getInquiryStatus(shortCode),
        enabled: /^[A-Fa-f\d]{8}$/.test(shortCode),
        refetchInterval: query => (query.state.data?.status === 'PENDING' ? 5_000 : false),
        retry: false,
    });

    return (
        <Card className='gap-4 p-5'>
            <div className='flex flex-wrap items-center justify-between gap-2'>
                <Typography variant='body1' weight='bold'>
                    {index ? `کالای ${index.toLocaleString('fa-IR')}` : 'استعلام'} · #{shortCode.toUpperCase()}
                </Typography>
                {inquiry.data && (
                    <span aria-live='polite' className='rounded-full bg-muted px-3 py-1 text-sm font-semibold'>
                        {statusLabels[inquiry.data.status]}
                    </span>
                )}
            </div>
            {inquiry.isLoading && <Typography className='text-muted-foreground'>در حال دریافت وضعیت…</Typography>}
            {!/^[A-Fa-f\d]{8}$/.test(shortCode) && (
                <Typography role='alert' className='text-destructive'>کد پیگیری معتبر نیست.</Typography>
            )}
            {inquiry.isError && (
                <div role='alert' className='space-y-3'>
                    <Typography className='text-destructive'>
                        {inquiry.error instanceof Error ? inquiry.error.message : 'دریافت وضعیت استعلام ممکن نشد.'}
                    </Typography>
                    <Button variant='outline' onClick={() => void inquiry.refetch()}>تلاش دوباره</Button>
                </div>
            )}
            {inquiry.data?.status === 'PENDING' && (
                <Typography variant='body2' className='text-muted-foreground'>وضعیت به‌صورت خودکار هر ۵ ثانیه بررسی می‌شود.</Typography>
            )}
            {inquiry.data?.status === 'QUOTED' && inquiry.data.payUrl && (
                <Button asChild>
                    <Link href={inquiry.data.payUrl}>مشاهدهٔ قیمت قطعی و پرداخت</Link>
                </Button>
            )}
            {inquiry.data?.status === 'QUOTED' && !inquiry.data.payUrl && (
                <Typography role='alert' className='text-destructive'>لینک پرداخت این استعلام در دسترس نیست؛ دوباره تلاش کنید.</Typography>
            )}
        </Card>
    );
};
