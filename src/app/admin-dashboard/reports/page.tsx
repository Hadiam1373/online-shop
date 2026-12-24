'use client';

import { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { HeaderTitle } from '@/components';
import { Spinner } from '@/components/ui/spinner';
import { Typography } from '@/components/ui/typography';
import styles from '../admin-dashboard.module.css';
import {
    useGetReportCustomers,
    useGetReportInventory,
    useGetReportProducts,
    useGetReportSales,
} from '@/lib/api/admin/admin.query';
import {
    ArrowLeft,
    Boxes,
    CircleDollarSign,
    PackageCheck,
    ShoppingCart,
    TrendingUp,
    UserRoundCheck,
    Users,
} from 'lucide-react';

const numberFormat = (value: number) =>
    new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 }).format(value);

const currencyFormat = (value: number) =>
    `${new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 }).format(value)} تومان`;

const shortDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return new Intl.DateTimeFormat('fa-IR', { month: 'short', day: 'numeric' }).format(date);
};

function SalesChart({ data }: { data: { date: string; revenue: number }[] }) {
    const width = 800;
    const height = 260;
    const padding = { top: 18, right: 18, bottom: 34, left: 48 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;
    const max = Math.max(...data.map(item => item.revenue), 1);
    const points = data.map((item, index) => ({
        x: padding.left + (data.length <= 1 ? chartWidth / 2 : (index / (data.length - 1)) * chartWidth),
        y: padding.top + chartHeight - (item.revenue / max) * chartHeight,
        ...item,
    }));
    const line = points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ');
    const area = points.length
        ? `${line} L ${points[points.length - 1].x} ${padding.top + chartHeight} L ${points[0].x} ${padding.top + chartHeight} Z`
        : '';

    if (!data.length) {
        return (
            <div className='flex h-64 items-center justify-center text-sm text-muted-foreground'>
                داده‌ای برای نمودار فروش وجود ندارد.
            </div>
        );
    }

    return (
        <div className='overflow-x-auto'>
            <svg viewBox={`0 0 ${width} ${height}`} className='h-64 min-w-[620px] w-full' role='img' aria-label='نمودار درآمد روزانه'>
                <defs>
                    <linearGradient id='salesArea' x1='0' y1='0' x2='0' y2='1'>
                        <stop offset='0%' stopColor='var(--primary)' stopOpacity='.28' />
                        <stop offset='100%' stopColor='var(--primary)' stopOpacity='.02' />
                    </linearGradient>
                </defs>
                {[0, 1, 2, 3].map(step => {
                    const y = padding.top + (step / 3) * chartHeight;
                    const value = max - (step / 3) * max;
                    return (
                        <g key={step}>
                            <line x1={padding.left} x2={width - padding.right} y1={y} y2={y} stroke='var(--border)' strokeDasharray='4 5' />
                            <text x={padding.left - 8} y={y + 4} textAnchor='end' fill='var(--muted-foreground)' fontSize='11'>
                                {numberFormat(value)}
                            </text>
                        </g>
                    );
                })}
                <path d={area} fill='url(#salesArea)' />
                <path d={line} fill='none' stroke='var(--primary)' strokeWidth='3' strokeLinecap='round' strokeLinejoin='round' />
                {points.map((point, index) => (
                    <g key={`${point.date}-${index}`}>
                        <circle cx={point.x} cy={point.y} r='4' fill='var(--card)' stroke='var(--primary)' strokeWidth='3' />
                        {(points.length <= 10 || index % Math.ceil(points.length / 8) === 0 || index === points.length - 1) && (
                            <text x={point.x} y={height - 10} textAnchor='middle' fill='var(--muted-foreground)' fontSize='11'>
                                {shortDate(point.date)}
                            </text>
                        )}
                    </g>
                ))}
            </svg>
        </div>
    );
}

export default function ReportsPage() {
    const router = useRouter();
    const sales = useGetReportSales();
    const inventory = useGetReportInventory();
    const customers = useGetReportCustomers();
    const products = useGetReportProducts();
    const isLoading = sales.isLoading || inventory.isLoading || customers.isLoading || products.isLoading;

    const statusEntries = useMemo(
        () => Object.entries(sales.data?.statusBreakdown ?? {}).sort(([, a], [, b]) => b - a),
        [sales.data?.statusBreakdown],
    );
    const statusMax = Math.max(...statusEntries.map(([, value]) => value), 1);

    const reportLinks = [
        { href: '/admin-dashboard/reports/sales', label: 'گزارش فروش', description: 'فروش روزانه و وضعیت سفارش‌ها', icon: TrendingUp },
        { href: '/admin-dashboard/reports/products', label: 'گزارش محصولات', description: 'عملکرد و پرفروش‌ترین محصولات', icon: PackageCheck },
        { href: '/admin-dashboard/reports/inventory', label: 'گزارش موجودی', description: 'کالاهای کم‌موجود و موجودی بالا', icon: Boxes },
        { href: '/admin-dashboard/reports/customers', label: 'گزارش مشتریان', description: 'مشتریان فعال و بازدیدهای اخیر', icon: Users },
    ];

    const salesSummary = sales.data?.summary;
    const stats = [
        {
            label: 'درآمد کل',
            value: salesSummary ? currencyFormat(salesSummary.totalRevenue) : '—',
            icon: CircleDollarSign,
            tone: 'bg-emerald-500/10 text-emerald-600',
        },
        {
            label: 'تعداد سفارش',
            value: salesSummary ? numberFormat(salesSummary.totalOrders) : '—',
            icon: ShoppingCart,
            tone: 'bg-blue-500/10 text-blue-600',
        },
        {
            label: 'میانگین هر سفارش',
            value: salesSummary ? currencyFormat(Number(salesSummary.averageOrderValue)) : '—',
            icon: TrendingUp,
            tone: 'bg-violet-500/10 text-violet-600',
        },
        {
            label: 'مشتریان فعال (۳۰ روز)',
            value: customers.data ? numberFormat(customers.data.activeCustomersLast30Days) : '—',
            icon: UserRoundCheck,
            tone: 'bg-amber-500/10 text-amber-600',
        },
    ];

    return (
        <div className={styles['form_wrapper']} dir='rtl'>
            <div className='mb-6 flex flex-wrap items-end justify-between gap-3'>
                <HeaderTitle title='مرور گزارشات' />
                <Typography variant='body2' className='text-muted-foreground'>
                    نمای کلی عملکرد فروشگاه
                </Typography>
            </div>

            {isLoading && (
                <div className='flex min-h-64 items-center justify-center'>
                    <Spinner />
                </div>
            )}

            {!isLoading && (
                <div className='space-y-6'>
                    <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4'>
                        {stats.map(stat => {
                            const Icon = stat.icon;
                            return (
                                <div key={stat.label} className='rounded-2xl border border-border bg-card p-5'>
                                    <div className='flex items-center justify-between gap-3'>
                                        <div>
                                            <Typography variant='body2' className='text-muted-foreground'>
                                                {stat.label}
                                            </Typography>
                                            <Typography variant='subtitle2' weight='bold' className='mt-2 text-foreground'>
                                                {stat.value}
                                            </Typography>
                                        </div>
                                        <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${stat.tone}`}>
                                            <Icon className='size-5' />
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className='grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]'>
                        <section className='rounded-2xl border border-border bg-card p-5'>
                            <div className='mb-4'>
                                <Typography variant='subtitle2' weight='bold'>روند درآمد</Typography>
                                <Typography variant='caption' className='mt-1 text-muted-foreground'>درآمد ثبت‌شده در بازه گزارش فروش</Typography>
                            </div>
                            <SalesChart data={sales.data?.dailySales ?? []} />
                        </section>

                        <section className='rounded-2xl border border-border bg-card p-5'>
                            <Typography variant='subtitle2' weight='bold'>وضعیت سفارش‌ها</Typography>
                            {statusEntries.length ? (
                                <div className='mt-5 space-y-4'>
                                    {statusEntries.map(([status, value]) => (
                                        <div key={status}>
                                            <div className='mb-1.5 flex items-center justify-between gap-3 text-sm'>
                                                <span className='text-muted-foreground'>{status}</span>
                                                <span className='font-semibold'>{numberFormat(value)}</span>
                                            </div>
                                            <div className='h-2 overflow-hidden rounded-full bg-muted'>
                                                <div className='h-full rounded-full bg-primary' style={{ width: `${(value / statusMax) * 100}%` }} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className='mt-5 text-sm text-muted-foreground'>داده‌ای برای وضعیت سفارش‌ها وجود ندارد.</p>
                            )}
                        </section>
                    </div>

                    <div className='grid grid-cols-1 gap-4 lg:grid-cols-3'>
                        <section className='rounded-2xl border border-border bg-card p-5'>
                            <Typography variant='subtitle2' weight='bold'>موجودی و انبار</Typography>
                            <div className='mt-5 grid grid-cols-2 gap-3'>
                                <div className='rounded-xl bg-amber-500/10 p-4'>
                                    <Typography variant='h5' weight='bold'>{numberFormat(inventory.data?.summary.totalLowStock ?? 0)}</Typography>
                                    <Typography variant='caption' className='text-muted-foreground'>کم‌موجود</Typography>
                                </div>
                                <div className='rounded-xl bg-red-500/10 p-4'>
                                    <Typography variant='h5' weight='bold'>{numberFormat(inventory.data?.summary.totalOutOfStock ?? 0)}</Typography>
                                    <Typography variant='caption' className='text-muted-foreground'>ناموجود</Typography>
                                </div>
                            </div>
                        </section>

                        <section className='rounded-2xl border border-border bg-card p-5'>
                            <Typography variant='subtitle2' weight='bold'>مشتریان</Typography>
                            <div className='mt-5 space-y-3'>
                                <div className='flex items-center justify-between border-b border-border pb-3'>
                                    <span className='text-sm text-muted-foreground'>کل مشتریان</span>
                                    <span className='font-semibold'>{numberFormat(customers.data?.totalCustomers ?? 0)}</span>
                                </div>
                                <div className='flex items-center justify-between'>
                                    <span className='text-sm text-muted-foreground'>فعال در ۳۰ روز اخیر</span>
                                    <span className='font-semibold'>{numberFormat(customers.data?.activeCustomersLast30Days ?? 0)}</span>
                                </div>
                            </div>
                        </section>

                        <section className='rounded-2xl border border-border bg-card p-5'>
                            <Typography variant='subtitle2' weight='bold'>سود</Typography>
                            <p className='mt-5 text-sm font-semibold text-amber-600'>داده‌نشده</p>
                            <Typography variant='caption' className='mt-2 block text-muted-foreground'>
                                API فعلی بهای تمام‌شده کالا را در اختیار ندارد؛ برای محاسبه سود نیاز به داده بهای تمام‌شده است.
                            </Typography>
                        </section>
                    </div>

                    <section className='rounded-2xl border border-border bg-card p-5'>
                        <div className='mb-4'>
                            <Typography variant='subtitle2' weight='bold'>محصولات پربازدید گزارش</Typography>
                            <Typography variant='caption' className='mt-1 text-muted-foreground'>بر اساس تعداد سفارش ثبت‌شده</Typography>
                        </div>
                        <div className='overflow-x-auto'>
                            <table className='w-full text-right text-sm'>
                                <thead>
                                    <tr className='border-b border-border text-muted-foreground'>
                                        <th className='pb-3 font-medium'>محصول</th>
                                        <th className='pb-3 font-medium'>تعداد سفارش</th>
                                        <th className='pb-3 font-medium'>موجودی</th>
                                        <th className='pb-3 font-medium'>امتیاز</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[...(products.data?.data ?? [])]
                                        .sort((a, b) => b.orderCount - a.orderCount)
                                        .slice(0, 5)
                                        .map(product => (
                                            <tr key={product.id} className='border-b border-border last:border-0'>
                                                <td className='py-3 font-medium'>{product.name}</td>
                                                <td className='py-3'>{numberFormat(product.orderCount)}</td>
                                                <td className='py-3'>{numberFormat(product.stock)}</td>
                                                <td className='py-3'>{numberFormat(Number(product.averageRating) || 0)}</td>
                                            </tr>
                                        ))}
                                </tbody>
                            </table>
                            {!products.data?.data.length && (
                                <p className='py-6 text-center text-sm text-muted-foreground'>محصولی برای نمایش وجود ندارد.</p>
                            )}
                        </div>
                    </section>

                    <section>
                        <Typography variant='subtitle2' weight='bold' className='mb-3'>گزارش‌های جزئی</Typography>
                        <div className='grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4'>
                            {reportLinks.map(link => {
                                const Icon = link.icon;
                                return (
                                    <button
                                        key={link.href}
                                        onClick={() => router.push(link.href)}
                                        className='group flex items-start gap-3 rounded-2xl border border-border bg-card p-4 text-right transition hover:border-primary/30 hover:shadow-sm'
                                    >
                                        <span className='flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary'>
                                            <Icon className='size-5' />
                                        </span>
                                        <div className='min-w-0 flex-1'>
                                            <Typography variant='body2' weight='bold'>{link.label}</Typography>
                                            <Typography variant='caption' className='mt-1 block text-muted-foreground'>{link.description}</Typography>
                                        </div>
                                        <ArrowLeft className='mt-3 size-4 shrink-0 text-muted-foreground transition group-hover:-translate-x-1 group-hover:text-primary' />
                                    </button>
                                );
                            })}
                        </div>
                    </section>
                </div>
            )}
        </div>
    );
}
