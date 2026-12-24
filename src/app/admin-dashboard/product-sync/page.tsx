'use client';

import { useCallback, useEffect, useState } from 'react';
import { HeaderTitle } from '@/components';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { Typography } from '@/components/ui/typography';
import axiosInstance from '@/lib/axios';
import styles from '../admin-dashboard.module.css';
import { RefreshCcw } from 'lucide-react';
import { toast } from 'sonner';

type ScraperJob = {
    status: 'idle' | 'running' | 'completed' | 'failed';
    progress: number;
    message: string;
    logs: string[];
    startedAt: string | null;
    finishedAt: string | null;
};

const initialJob: ScraperJob = {
    status: 'idle',
    progress: 0,
    message: 'در انتظار شروع به‌روزرسانی',
    logs: [],
    startedAt: null,
    finishedAt: null,
};

export default function ProductSyncPage() {
    const [job, setJob] = useState<ScraperJob>(initialJob);
    const [loading, setLoading] = useState(true);
    const [starting, setStarting] = useState(false);

    const loadStatus = useCallback(async () => {
        try {
            const response = await axiosInstance.get('/api/admin/products/update-scraper/status');
            setJob(response.data.job);
        } catch {
            // Status is retried while a running job is active.
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void loadStatus();
    }, [loadStatus]);

    useEffect(() => {
        if (job.status !== 'running') return;
        const timer = window.setInterval(() => void loadStatus(), 1000);
        return () => window.clearInterval(timer);
    }, [job.status, loadStatus]);

    const startUpdate = async () => {
        setStarting(true);
        try {
            const response = await axiosInstance.post('/api/admin/products/update-scraper');
            setJob(response.data.job);
            toast.success('به‌روزرسانی محصولات شروع شد.');
        } catch (error: unknown) {
            const message =
                typeof error === 'object' && error !== null && 'response' in error
                    ? (error as { response?: { data?: { message?: string } } }).response?.data?.message
                    : undefined;
            toast.error(message || 'شروع به‌روزرسانی ناموفق بود.');
        } finally {
            setStarting(false);
        }
    };

    const statusLabel =
        job.status === 'running'
            ? 'در حال اجرا'
            : job.status === 'completed'
              ? 'تکمیل‌شده'
              : job.status === 'failed'
                ? 'ناموفق'
                : 'آماده';

    return (
        <div className={styles['form_wrapper']} dir='rtl'>
            <HeaderTitle title='به‌روزرسانی محصولات' />

            {loading ? (
                <div className='flex min-h-64 items-center justify-center'>
                    <Spinner />
                </div>
            ) : (
                <div className='mt-6 space-y-5'>
                    <section className='rounded-2xl border border-border bg-card p-5'>
                        <div className='flex flex-wrap items-center justify-between gap-4'>
                            <div>
                                <Typography variant='subtitle2' weight='bold'>
                                    به‌روزرسانی از اسکریپت جمع‌آوری محصولات
                                </Typography>
                                <Typography variant='body2' className='mt-2 block text-muted-foreground'>
                                    اسکریپت پایتون اطلاعات محصولات را از منبع دریافت می‌کند و سپس پایگاه داده را به‌روزرسانی می‌کند.
                                </Typography>
                            </div>
                            <Button onClick={() => void startUpdate()} disabled={starting || job.status === 'running'}>
                                <RefreshCcw className={`ml-2 size-4 ${job.status === 'running' ? 'animate-spin' : ''}`} />
                                {starting || job.status === 'running' ? 'در حال اجرا...' : 'به‌روزرسانی محصولات'}
                            </Button>
                        </div>
                    </section>

                    <section className='rounded-2xl border border-border bg-card p-5'>
                        <div className='mb-3 flex items-center justify-between gap-3'>
                            <Typography variant='subtitle2' weight='bold'>
                                روند اجرا
                            </Typography>
                            <span className='text-sm font-medium text-muted-foreground'>
                                {statusLabel} — {job.progress}٪
                            </span>
                        </div>
                        <div
                            role='progressbar'
                            aria-label='پیشرفت به‌روزرسانی محصولات'
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={job.progress}
                            className='h-3 overflow-hidden rounded-full bg-muted'
                        >
                            <div
                                className={`h-full rounded-full transition-all duration-500 ${
                                    job.status === 'failed' ? 'bg-red-500' : 'bg-primary'
                                }`}
                                style={{ width: `${Math.max(0, Math.min(100, job.progress))}%` }}
                            />
                        </div>
                        <Typography variant='body2' className='mt-3 block text-muted-foreground'>
                            {job.message}
                        </Typography>
                    </section>

                    <section className='rounded-2xl border border-border bg-card p-5'>
                        <Typography variant='subtitle2' weight='bold'>
                            نحوه اجرا
                        </Typography>
                        <ol className='mt-4 list-decimal space-y-2 pr-5 text-sm leading-7 text-muted-foreground'>
                            <li>اجرای اسکریپت <span dir='ltr' className='font-mono'>scrape_prices_full.py</span> با Python.</li>
                            <li>جمع‌آوری یا بازیابی فهرست محصولات و مرور صفحات آن‌ها.</li>
                            <li>دریافت جزئیات، قیمت‌ها، موجودی و اطلاعات دسته‌بندی محصولات.</li>
                            <li>اجرای اسکریپت همگام‌سازی Node.js برای اعمال تغییرات در پایگاه داده.</li>
                            <li>ثبت نتیجه نهایی و نمایش وضعیت در این صفحه.</li>
                        </ol>
                    </section>

                    <section className='rounded-2xl border border-border bg-card p-5'>
                        <Typography variant='subtitle2' weight='bold'>
                            خروجی اجرای اسکریپت
                        </Typography>
                        <pre
                            dir='ltr'
                            className='mt-4 max-h-96 overflow-auto rounded-xl bg-zinc-950 p-4 text-left font-mono text-xs leading-5 text-zinc-100'
                        >
                            {job.logs.length ? job.logs.join('\n') : 'هنوز خروجی‌ای ثبت نشده است.'}
                        </pre>
                    </section>
                </div>
            )}
        </div>
    );
}
