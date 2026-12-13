'use client';

import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import { useMutation, useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import Header from '@/components/ui/shared/header/header';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import { Typography } from '@/components/ui/typography';
import { QuoteServiceError, formatToman, getQuoteDetails, startQuotePayment } from '@/lib/api/quote-service';

const formatDigits = (value: number) => new Intl.NumberFormat('fa-IR', { minimumIntegerDigits: 2 }).format(value);

export default function QuotePaymentPage() {
    const { token } = useParams<{ token: string }>();
    const searchParams = useSearchParams();
    const [currentTime, setCurrentTime] = useState(Date.now());
    const quote = useQuery({
        queryKey: ['payable-quote', token],
        queryFn: () => getQuoteDetails(token),
        enabled: /^[a-f\d]{32}$/i.test(token),
        retry: false,
    });
    const payment = useMutation({
        mutationFn: () => startQuotePayment(token),
        onSuccess: result => window.location.assign(result.redirectUrl),
    });

    useEffect(() => {
        const timer = window.setInterval(() => setCurrentTime(Date.now()), 1_000);
        return () => window.clearInterval(timer);
    }, []);

    const expiry = quote.data ? new Date(quote.data.expiresAt).getTime() : 0;
    const remaining = Math.max(0, expiry - currentTime);
    const totalSeconds = Math.floor(remaining / 1_000);
    const hours = Math.floor(totalSeconds / 3_600);
    const minutes = Math.floor((totalSeconds % 3_600) / 60);
    const seconds = totalSeconds % 60;
    const expired = Boolean(quote.data) && remaining === 0;
    const paymentResult = searchParams.get('payment');

    return (
        <>
            <Header />
            <main className='mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-4 py-10 sm:px-6'>
                <Card className='gap-5 p-6 sm:p-10'>
                    <div>
                        <Typography variant='caption' className='text-primary'>پیش‌فاکتور آنلاین</Typography>
                        <Typography as='h1' variant='h6' weight='bold' className='mt-2'>قیمت قطعی و پرداخت</Typography>
                    </div>
                    {paymentResult === 'success' && (
                        <Typography role='status' className='rounded-xl bg-primary/10 p-4'>پرداخت با موفقیت ثبت شد. از خرید شما سپاسگزاریم.</Typography>
                    )}
                    {paymentResult === 'failed' && (
                        <Typography role='alert' className='rounded-xl bg-amber-500/10 p-4'>پرداخت تکمیل نشد. در صورت کسر وجه، نتیجه از طرف درگاه پیگیری می‌شود.</Typography>
                    )}
                    {quote.isLoading && <div className='flex justify-center p-8'><Spinner /></div>}
                    {quote.isError && (
                        <Card role='alert' className='gap-2 border border-destructive/40 p-5'>
                            <Typography weight='bold' className='text-destructive'>
                                {quote.error instanceof QuoteServiceError && quote.error.status === 410
                                    ? 'اعتبار پیش‌فاکتور به پایان رسیده است'
                                    : quote.error instanceof QuoteServiceError && quote.error.status === 404
                                      ? 'لینک پرداخت پیدا نشد'
                                      : 'دریافت پیش‌فاکتور ممکن نشد'}
                            </Typography>
                            <Typography variant='body2'>{quote.error.message}</Typography>
                        </Card>
                    )}
                    {quote.data && expired && (
                        <Card role='alert' className='gap-2 border border-destructive/40 p-5'>
                            <Typography weight='bold' className='text-destructive'>مهلت پرداخت به پایان رسیده است</Typography>
                            <Typography variant='body2'>برای دریافت قیمت جدید، استعلام تازه‌ای از سبد خرید ثبت کنید.</Typography>
                            <Button asChild className='mt-2'><Link href='/cart'>بازگشت به سبد خرید</Link></Button>
                        </Card>
                    )}
                    {quote.data && !expired && (
                        <>
                            <div className='flex items-center gap-4'>
                                {quote.data.productImage && (
                                    <img src={quote.data.productImage} alt='' className='size-20 rounded-xl border border-border object-cover' />
                                )}
                                <div>
                                    <Typography weight='bold'>{quote.data.productTitle}</Typography>
                                    <Typography variant='body2' className='mt-1 text-muted-foreground'>
                                        تعداد: {quote.data.qty.toLocaleString('fa-IR')}
                                    </Typography>
                                </div>
                            </div>
                            <div className='grid gap-4 rounded-xl bg-muted p-5 sm:grid-cols-2'>
                                <div>
                                    <Typography variant='body2' className='text-muted-foreground'>مبلغ قطعی پیش‌فاکتور</Typography>
                                    <Typography variant='h6' weight='bold' className='mt-2 text-primary'>{formatToman(quote.data.price)}</Typography>
                                </div>
                                <div>
                                    <Typography variant='body2' className='text-muted-foreground'>زمان باقی‌مانده</Typography>
                                    <Typography variant='h6' weight='bold' className='mt-2'>
                                        {formatDigits(hours)}:{formatDigits(minutes)}:{formatDigits(seconds)}
                                    </Typography>
                                </div>
                            </div>
                            <Typography variant='body2' className='text-muted-foreground'>
                                این مبلغ را فروشنده برای همین تعداد تأیید کرده و تا پایان زمان اعتبار ثابت می‌ماند.
                            </Typography>
                            {payment.isError && (
                                <Typography role='alert' className='text-destructive'>
                                    {payment.error instanceof Error ? payment.error.message : 'اتصال به درگاه پرداخت انجام نشد.'}
                                </Typography>
                            )}
                            <Button disabled={payment.isPending || expired} onClick={() => payment.mutate()}>
                                {payment.isPending ? 'در حال اتصال به درگاه…' : 'پرداخت امن'}
                            </Button>
                            <Typography variant='caption' className='text-center text-muted-foreground'>
                                اعتبار تا {new Intl.DateTimeFormat('fa-IR', { dateStyle: 'medium', timeStyle: 'short' }).format(expiry)}
                            </Typography>
                        </>
                    )}
                </Card>
            </main>
        </>
    );
}
