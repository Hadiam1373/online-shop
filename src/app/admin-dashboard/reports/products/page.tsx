'use client';
import React from 'react';
import { HeaderTitle } from '@/components';
import styles from '../../admin-dashboard.module.css';
import { useGetReportProducts } from '@/lib/api/admin/admin.query';
import { Spinner } from '@/components/ui/spinner';
import { Typography } from '@/components/ui/typography';

const faNumber = (value: number) => new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 }).format(value);
const faCurrency = (value: number) => `${faNumber(value)} تومان`;

export default function ProductsReportPage() {
    const { data, isLoading } = useGetReportProducts();

    return (
        <div className={styles['form_wrapper']} dir='rtl'>
            <HeaderTitle title='گزارش محصولات' />
            {isLoading && <div className='flex min-h-64 items-center justify-center'><Spinner /></div>}
            {!isLoading && data && (
                <section className='mt-6 rounded-2xl border border-border bg-card p-5'>
                    <Typography variant='subtitle2' weight='bold'>عملکرد محصولات</Typography>
                    <div className='mt-4 overflow-x-auto'>
                        <table className='w-full text-right text-sm'>
                            <thead><tr className='border-b border-border text-muted-foreground'>
                                <th className='pb-3'>محصول</th><th className='pb-3'>قیمت</th><th className='pb-3'>موجودی</th>
                                <th className='pb-3'>تعداد سفارش</th><th className='pb-3'>نظر</th><th className='pb-3'>امتیاز</th>
                            </tr></thead>
                            <tbody>
                                {[...data.data].sort((a, b) => b.orderCount - a.orderCount).map(product => (
                                    <tr key={product.id} className='border-b border-border last:border-0'>
                                        <td className='py-3 font-medium'>{product.name}</td>
                                        <td className='py-3'>{faCurrency(product.price)}</td>
                                        <td className='py-3'>{faNumber(product.stock)}</td>
                                        <td className='py-3'>{faNumber(product.orderCount)}</td>
                                        <td className='py-3'>{faNumber(product.reviewCount)}</td>
                                        <td className='py-3'>{faNumber(Number(product.averageRating) || 0)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {!data.data.length && <p className='py-6 text-center text-muted-foreground'>محصولی وجود ندارد.</p>}
                    </div>
                </section>
            )}
        </div>
    );
}
