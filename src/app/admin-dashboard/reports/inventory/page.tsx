'use client';
import React from 'react';
import { HeaderTitle } from '@/components';
import styles from '../../admin-dashboard.module.css';
import { useGetReportInventory } from '@/lib/api/admin/admin.query';
import { Spinner } from '@/components/ui/spinner';
import { Typography } from '@/components/ui/typography';

const faNumber = (value: number) => new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 }).format(value);
const faCurrency = (value: number) => `${faNumber(value)} تومان`;

export default function InventoryReportPage() {
    const { data, isLoading } = useGetReportInventory();

    return (
        <div className={styles['form_wrapper']} dir='rtl'>
            <HeaderTitle title='گزارش موجودی' />
            {isLoading && <div className='flex min-h-64 items-center justify-center'><Spinner /></div>}
            {!isLoading && data && (
                <div className='mt-6 space-y-5'>
                    <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
                        <div className='rounded-2xl border border-border bg-card p-5'>
                            <Typography variant='body2' className='text-muted-foreground'>کم‌موجود</Typography>
                            <Typography variant='h5' weight='bold' className='mt-2'>{faNumber(data.summary.totalLowStock)}</Typography>
                        </div>
                        <div className='rounded-2xl border border-border bg-card p-5'>
                            <Typography variant='body2' className='text-muted-foreground'>ناموجود</Typography>
                            <Typography variant='h5' weight='bold' className='mt-2'>{faNumber(data.summary.totalOutOfStock)}</Typography>
                        </div>
                        <div className='rounded-2xl border border-border bg-card p-5'>
                            <Typography variant='body2' className='text-muted-foreground'>آستانه کم‌موجودی</Typography>
                            <Typography variant='h5' weight='bold' className='mt-2'>{faNumber(data.lowStockThreshold)}</Typography>
                        </div>
                    </div>
                    <div className='grid grid-cols-1 gap-4 lg:grid-cols-2'>
                        {[
                            ['محصولات کم‌موجود', data.lowStock.map(item => ({ id: item.id, name: item.name, detail: faNumber(item.stock) }))],
                            ['محصولات ناموجود', data.outOfStock.map(item => ({ id: item.id, name: item.name, detail: faCurrency(item.price) }))],
                        ].map(([title, rows]) => (
                            <section key={title as string} className='rounded-2xl border border-border bg-card p-5'>
                                <Typography variant='subtitle2' weight='bold'>{title as string}</Typography>
                                <div className='mt-4 space-y-2'>
                                    {(rows as { id: string; name: string; detail: string }[]).map(row => (
                                        <div key={row.id} className='flex items-center justify-between gap-3 rounded-xl bg-muted/50 px-4 py-3'>
                                            <span className='text-sm'>{row.name}</span>
                                            <span className='text-sm font-semibold'>{row.detail}</span>
                                        </div>
                                    ))}
                                    {!(rows as unknown[]).length && <p className='text-sm text-muted-foreground'>داده‌ای وجود ندارد.</p>}
                                </div>
                            </section>
                        ))}
                    </div>
                    <section className='rounded-2xl border border-border bg-card p-5'>
                        <Typography variant='subtitle2' weight='bold'>بیشترین موجودی</Typography>
                        <div className='mt-4 space-y-2'>
                            {data.topStock.map(item => (
                                <div key={item.id} className='flex items-center justify-between gap-3 rounded-xl bg-muted/50 px-4 py-3'>
                                    <span className='text-sm'>{item.name}</span>
                                    <span className='text-sm font-semibold'>{faNumber(item.stock)} عدد</span>
                                </div>
                            ))}
                            {!data.topStock.length && <p className='text-sm text-muted-foreground'>داده‌ای وجود ندارد.</p>}
                        </div>
                    </section>
                </div>
            )}
        </div>
    );
}
