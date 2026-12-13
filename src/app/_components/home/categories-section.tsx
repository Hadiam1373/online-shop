'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { Typography } from '@/components/ui/typography';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetCategories } from '@/lib/api/categories/categories.query';
import { CircuitBoard, Droplets, Fan, Flame, Gauge, Settings2 } from 'lucide-react';

const ICONS = [Settings2, Droplets, Gauge, CircuitBoard, Fan, Flame];

const FALLBACK_CATEGORIES = [
    { id: 'boiler-parts', name: 'پمپ و قطعات هیدرولیک', image: '/image/categories/pump-hydraulics.svg' },
    { id: 'control-board', name: 'برد و قطعات الکترونیکی', image: '/image/categories/control-board.svg' },
    { id: 'heat-exchanger', name: 'مبدل حرارتی و آب‌بندی', image: '/image/categories/heat-exchanger.svg' },
    { id: 'gas-valves', name: 'شیر گاز و شیرآلات', image: '/image/categories/gas-valves.svg' },
    { id: 'sensors', name: 'سنسور و پرشر', image: '/image/categories/sensors-switches.svg' },
    { id: 'fan-flue', name: 'فن و دودکش', image: '/image/categories/fan-flue.svg' },
];

export const CategoriesSection = () => {
    const { data, isLoading } = useGetCategories();
    const categories = data?.data && data?.data?.length > 0 ? data?.data : FALLBACK_CATEGORIES;

    return (
        <section className='mx-auto max-w-[1280px] px-4 py-16 lg:px-8'>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5 }}
                className='mb-8 text-center'
            >
                <Typography as='h2' variant='subtitle1' md-variant='h5' weight='bold' className='text-foreground'>
                    قطعهٔ موردنیازت را سریع پیدا کن
                </Typography>
                <Typography variant='body2' className='mt-2 text-muted-foreground'>
                    دسته‌بندی‌های پرکاربرد قطعات پکیج و شوفاژ دیواری
                </Typography>
            </motion.div>

            {isLoading ? (
                <div className='grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6'>
                    {Array.from({ length: 6 }).map((_, i) => (
                        <Skeleton key={i} className='h-28 rounded-2xl' />
                    ))}
                </div>
            ) : (
                <div className='grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4'>
                    {categories?.slice(0, 8).map((cat, i) => {
                        const Icon = ICONS[i % ICONS.length];
                        return (
                            <motion.div
                                key={cat.id}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{ duration: 0.4, delay: i * 0.06 }}
                            >
                                <Link
                                    href={`/products?categoryId=${encodeURIComponent(cat.id)}`}
                                    className='group overflow-hidden rounded-2xl border border-border bg-card text-center transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-md'
                                >
                                    <div className='relative aspect-[4/3] overflow-hidden bg-muted'>
                                        {cat.image ? (
                                            <Image
                                                src={cat.image}
                                                alt={cat.name}
                                                fill
                                                sizes='(max-width: 576px) 45vw, (max-width: 992px) 30vw, 23vw'
                                                className='object-cover transition-transform duration-300 group-hover:scale-105'
                                            />
                                        ) : (
                                            <span className='flex size-full items-center justify-center bg-accent text-primary'>
                                                <Icon className='size-10' aria-hidden='true' />
                                            </span>
                                        )}
                                    </div>
                                    <Typography variant='caption' weight='bold' className='block min-h-12 px-2 py-3 text-foreground'>
                                        {cat.name}
                                    </Typography>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            )}
        </section>
    );
};
