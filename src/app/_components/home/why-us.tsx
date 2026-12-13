'use client';

import { motion } from 'motion/react';
import { Typography } from '@/components/ui/typography';
import { BadgeCheck, ClipboardCheck, Headset, PackageCheck, SearchCheck, Truck } from 'lucide-react';

const FEATURES = [
    { icon: BadgeCheck, title: 'کیفیت قابل‌اعتماد', description: 'مشخصات هر قطعه را ببین و پیش از سفارش، مدل سازگار را بررسی کن.' },
    { icon: Truck, title: 'ارسال با بسته‌بندی مناسب', description: 'قطعات با دقت بسته‌بندی می‌شوند تا سالم به دستت برسند.' },
    { icon: SearchCheck, title: 'پیدا کردن قطعهٔ درست', description: 'دسته‌بندی روشن کمک می‌کند قطعات موردنیازت را سریع‌تر پیدا کنی.' },
    { icon: ClipboardCheck, title: 'اطلاعات فنی شفاف', description: 'مشخصات، کاربرد و سازگاری هر محصول را در صفحهٔ آن بررسی کن.' },
    { icon: Headset, title: 'پشتیبانی برای انتخاب', description: 'اگر دربارهٔ مدل دستگاه یا سازگاری قطعه مطمئن نیستی، از ما بپرس.' },
    { icon: PackageCheck, title: 'خرید آسان و مطمئن', description: 'قطعه را انتخاب کن، سفارش را ثبت کن و وضعیت خریدت را پیگیری کن.' },
];

export const WhyUs = () => {
    return (
        <section className='bg-muted/30 py-16'>
            <div className='mx-auto max-w-[1280px] px-4 lg:px-8'>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5 }}
                    className='mb-10 text-center'
                >
                    <Typography as='h2' variant='subtitle1' md-variant='h5' weight='bold' className='text-foreground'>
                        چرا ترموپارت؟
                    </Typography>
                    <Typography variant='body2' className='mt-2 text-muted-foreground'>
                        خرید ساده‌تر قطعات پکیج، با تمرکز بر سازگاری و اطلاعات روشن
                    </Typography>
                </motion.div>
                <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
                    {FEATURES.map((feature, i) => {
                        const Icon = feature.icon;
                        return (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
                                whileHover={{ y: -4 }}
                                className='flex items-start gap-4 rounded-2xl border border-border bg-card p-5'
                            >
                                <span className='flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary'>
                                    <Icon className='size-5' />
                                </span>
                                <div>
                                    <Typography variant='body1' weight='bold' className='text-foreground'>
                                        {feature.title}
                                    </Typography>
                                    <Typography variant='body2' className='mt-1 text-muted-foreground'>
                                        {feature.description}
                                    </Typography>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
