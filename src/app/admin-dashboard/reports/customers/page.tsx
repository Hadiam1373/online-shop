'use client';
import React from 'react';
import { HeaderTitle } from '@/components';
import styles from '../../admin-dashboard.module.css';
import { useGetReportCustomers } from '@/lib/api/admin/admin.query';
import { Spinner } from '@/components/ui/spinner';
import { Typography } from '@/components/ui/typography';

const faNumber = (value: number) => new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 }).format(value);
const faDate = (value: string) => new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: 'short', day: 'numeric' }).format(new Date(value));

export default function CustomersReportPage() {
    const { data, isLoading } = useGetReportCustomers();

    return (
        <div className={styles['form_wrapper']} dir='rtl'>
            <HeaderTitle title='بینش مشتریان' />
            {isLoading && <div className='flex min-h-64 items-center justify-center'><Spinner /></div>}
            {!isLoading && data && (
                <div className='mt-6 space-y-5'>
                    <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                        <div className='rounded-2xl border border-border bg-card p-5'>
                            <Typography variant='body2' className='text-muted-foreground'>کل مشتریان</Typography>
                            <Typography variant='h5' weight='bold' className='mt-2'>{faNumber(data.totalCustomers)}</Typography>
                        </div>
                        <div className='rounded-2xl border border-border bg-card p-5'>
                            <Typography variant='body2' className='text-muted-foreground'>مشتریان فعال (۳۰ روز اخیر)</Typography>
                            <Typography variant='h5' weight='bold' className='mt-2'>{faNumber(data.activeCustomersLast30Days)}</Typography>
                        </div>
                    </div>
                    <div className='grid grid-cols-1 gap-4 lg:grid-cols-2'>
                        <section className='rounded-2xl border border-border bg-card p-5'>
                            <Typography variant='subtitle2' weight='bold'>برترین مشتریان</Typography>
                            <div className='mt-4 space-y-2'>
                                {data.topCustomers.map(customer => (
                                    <div key={customer.id} className='flex items-center justify-between gap-3 rounded-xl bg-muted/50 px-4 py-3'>
                                        <span className='min-w-0 truncate text-sm'>{customer.email ?? 'بدون ایمیل'}</span>
                                        <span className='shrink-0 text-sm font-semibold'>{faNumber(customer._count.orders)} سفارش</span>
                                    </div>
                                ))}
                                {!data.topCustomers.length && <p className='text-sm text-muted-foreground'>داده‌ای وجود ندارد.</p>}
                            </div>
                        </section>
                        <section className='rounded-2xl border border-border bg-card p-5'>
                            <Typography variant='subtitle2' weight='bold'>مشتریان اخیر</Typography>
                            <div className='mt-4 space-y-2'>
                                {data.recentCustomers.map(customer => (
                                    <div key={customer.id} className='flex items-center justify-between gap-3 rounded-xl bg-muted/50 px-4 py-3'>
                                        <span className='min-w-0 truncate text-sm'>{customer.email ?? 'بدون ایمیل'}</span>
                                        <span className='shrink-0 text-sm text-muted-foreground'>{faDate(customer.createdAt)}</span>
                                    </div>
                                ))}
                                {!data.recentCustomers.length && <p className='text-sm text-muted-foreground'>داده‌ای وجود ندارد.</p>}
                            </div>
                        </section>
                    </div>
                </div>
            )}
        </div>
    );
}
