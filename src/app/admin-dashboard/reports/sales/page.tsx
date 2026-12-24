'use client';
import React from 'react';
import { HeaderTitle } from '@/components';
import styles from '../../admin-dashboard.module.css';
import { useGetReportSales } from '@/lib/api/admin/admin.query';
import { Spinner } from '@/components/ui/spinner';
import { Typography } from '@/components/ui/typography';

const faNumber = (value: number) => new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 }).format(value);
const faCurrency = (value: number) => `${faNumber(value)} تومان`;
const faDate = (value: string) => new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: 'short', day: 'numeric' }).format(new Date(value));

const normalizeDailySales = (items: { date: string; revenue: number; orders: number }[]) => {
    const grouped = new Map<string, { date: string; revenue: number; orders: number }>();
    items.forEach(item => {
        const current = grouped.get(item.date);
        grouped.set(item.date, {
            date: item.date,
            revenue: (current?.revenue ?? 0) + item.revenue,
            orders: (current?.orders ?? 0) + item.orders,
        });
    });
    return [...grouped.values()].sort((a, b) => a.date.localeCompare(b.date));
};

export default function SalesReportPage() {
    const { data, isLoading } = useGetReportSales();
    const dailySales = data ? normalizeDailySales(data.dailySales) : [];

    return (
        <div className={styles['form_wrapper']} dir='rtl'>
            <HeaderTitle title='گزارش فروش' />
            {isLoading && <div className='flex min-h-64 items-center justify-center'><Spinner /></div>}
            {!isLoading && data && (
                <div className='mt-6 space-y-5'>
                    <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
                        {[
                            ['درآمد کل', faCurrency(data.summary.totalRevenue)],
                            ['تعداد سفارش', faNumber(data.summary.totalOrders)],
                            ['میانگین سفارش', faCurrency(Number(data.summary.averageOrderValue))],
                        ].map(([label, value]) => (
                            <div key={label} className='rounded-2xl border border-border bg-card p-5'>
                                <Typography variant='body2' className='text-muted-foreground'>{label}</Typography>
                                <Typography variant='subtitle2' weight='bold' className='mt-2'>{value}</Typography>
                            </div>
                        ))}
                    </div>
                    <section className='grid grid-cols-1 gap-4 lg:grid-cols-2'>
                        <div className='rounded-2xl border border-border bg-card p-5'>
                            <Typography variant='subtitle2' weight='bold'>فروش روزانه</Typography>
                            <div className='mt-4 overflow-x-auto'>
                                <table className='w-full text-right text-sm'>
                                    <thead><tr className='border-b border-border text-muted-foreground'>
                                        <th className='pb-3'>تاریخ</th><th className='pb-3'>درآمد</th><th className='pb-3'>سفارش</th>
                                    </tr></thead>
                                    <tbody>
                                        {dailySales.map(item => (
                                            <tr key={item.date} className='border-b border-border last:border-0'>
                                                <td className='py-3'>{faDate(item.date)}</td>
                                                <td className='py-3'>{faCurrency(item.revenue)}</td>
                                                <td className='py-3'>{faNumber(item.orders)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                {!dailySales.length && <p className='py-6 text-center text-muted-foreground'>داده‌ای وجود ندارد.</p>}
                            </div>
                        </div>
                        <div className='rounded-2xl border border-border bg-card p-5'>
                            <Typography variant='subtitle2' weight='bold'>وضعیت سفارش‌ها</Typography>
                            <div className='mt-4 space-y-3'>
                                {Object.entries(data.statusBreakdown).map(([status, count]) => (
                                    <div key={status} className='flex items-center justify-between rounded-xl bg-muted/50 px-4 py-3'>
                                        <span className='text-sm text-muted-foreground'>{status}</span>
                                        <span className='font-semibold'>{faNumber(count)}</span>
                                    </div>
                                ))}
                                {!Object.keys(data.statusBreakdown).length && <p className='text-sm text-muted-foreground'>داده‌ای وجود ندارد.</p>}
                            </div>
                        </div>
                    </section>
                </div>
            )}
        </div>
    );
}
