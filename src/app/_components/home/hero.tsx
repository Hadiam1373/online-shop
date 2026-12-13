'use client';

import { Button } from '@/components/ui/button';
import { motion, useReducedMotion } from 'motion/react';
import Link from 'next/link';
import { ArrowLeft, ChevronDown, Flame, Gauge, Settings2, ShieldCheck, Wrench } from 'lucide-react';

export const Hero = () => {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section className='relative overflow-hidden border-b border-border bg-background'>
            <div className='absolute inset-0 -z-10 bg-linear-to-l from-accent/70 via-background to-background' />
            <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                className='absolute -top-24 -left-24 -z-10 size-72 rounded-full bg-primary/20 blur-3xl'
                aria-hidden='true'
            />

            <div className='mx-auto flex max-w-[1280px] flex-col-reverse items-center gap-10 px-4 pt-12 pb-20 md:flex-row md:py-20 lg:px-8'>
                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, x: 28 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.65, ease: 'easeOut', staggerChildren: 0.12 }}
                    className='flex flex-1 flex-col items-start gap-5 text-right'
                >
                    <motion.span
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className='rounded-full border border-primary/15 bg-white/70 px-4 py-1.5 text-sm font-medium text-primary'
                    >
                        فروشگاه تخصصی قطعات پکیج دیواری
                    </motion.span>

                    <motion.h1
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, delay: 0.22 }}
                        className='text-4xl font-bold leading-[1.35] text-foreground md:text-5xl lg:text-6xl'
                    >
                        قطعهٔ درست، گرمای بی‌دردسر
                    </motion.h1>

                    <motion.p
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.34 }}
                        className='max-w-md text-muted-foreground'
                    >
                        قطعات موردنیاز پکیج و شوفاژ دیواری را با مشخصات روشن پیدا کن؛ برای انتخاب سازگار با مدل دستگاهت از ما راهنمایی بگیر.
                    </motion.p>

                    <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.46 }}
                        className='flex flex-wrap items-center gap-3'
                    >
                        <Link href='/products'>
                            <Button size='lg' className='rounded-full px-8 gap-2 transition-transform hover:scale-[1.03] active:scale-[0.98]'>
                                مشاهدهٔ قطعات
                                <ArrowLeft className='size-4' />
                            </Button>
                        </Link>
                        <div className='flex items-center gap-2 text-sm text-muted-foreground'>
                            <ShieldCheck className='size-4 text-primary' />
                            قطعات باکیفیت و مطمئن
                        </div>
                        <div className='flex items-center gap-2 text-sm text-muted-foreground'>
                            <Wrench className='size-4 text-primary' />
                            راهنمای انتخاب قطعه
                        </div>
                    </motion.div>
                </motion.div>

                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94, y: 18 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
                    className='flex w-full flex-1 items-center justify-center md:w-auto'
                >
                        <motion.div
                            animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                            className='relative flex h-[330px] w-full max-w-[470px] items-center justify-center overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950 p-6 text-white shadow-2xl shadow-primary/20 ring-8 ring-white/70 md:h-[490px] md:p-10'
                        >
                            <div className='absolute inset-0 bg-[radial-gradient(ellipse_at_55%_45%,rgba(245,158,11,0.22),transparent_58%)]' aria-hidden='true' />
                            <div className='absolute inset-5 rounded-[1.5rem] border border-white/10' aria-hidden='true' />
                            <div className='relative grid w-full max-w-sm grid-cols-2 gap-3 md:gap-4' aria-label='نمونه قطعات پکیج دیواری'>
                                <div className='col-span-2 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur'>
                                    <div>
                                        <span className='text-xs text-slate-300'>قطعات پکیج</span>
                                        <p className='mt-1 text-lg font-bold md:text-xl'>همه‌چیز برای تعمیر</p>
                                    </div>
                                    <span className='flex size-14 items-center justify-center rounded-2xl bg-amber-400 text-slate-950'>
                                        <Settings2 className='size-7' />
                                    </span>
                                </div>
                                {[
                                    { icon: Flame, label: 'شیر گاز', color: 'bg-orange-400/15 text-orange-300' },
                                    { icon: Gauge, label: 'سنسور و پرشر', color: 'bg-sky-400/15 text-sky-300' },
                                    { icon: Wrench, label: 'پمپ و قطعات', color: 'bg-emerald-400/15 text-emerald-300' },
                                    { icon: ShieldCheck, label: 'برد و کنترل', color: 'bg-violet-400/15 text-violet-300' },
                                ].map(({ icon: Icon, label, color }) => (
                                    <div key={label} className='flex min-h-24 flex-col items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.06] p-3'>
                                        <span className={`flex size-10 items-center justify-center rounded-xl ${color}`}>
                                            <Icon className='size-5' />
                                        </span>
                                        <span className='text-xs font-medium text-slate-200'>{label}</span>
                                    </div>
                                ))}
                            </div>
                            <motion.div
                                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.45, delay: 0.75 }}
                                className='absolute bottom-5 right-5 rounded-2xl border border-white/10 bg-slate-900/90 px-4 py-3 shadow-lg backdrop-blur'
                            >
                                <p className='text-sm font-bold text-white'>انتخاب مطمئن برای دستگاه شما</p>
                                <p className='mt-1 text-xs text-slate-300'>مشخصات و سازگاری را بررسی کنید</p>
                            </motion.div>
                        </motion.div>
                </motion.div>
            </div>

            <div className='absolute inset-x-0 bottom-4 flex flex-col items-center gap-1 text-muted-foreground'>
                <span className='text-xs'>اسکرول کنید</span>
                <motion.span
                    animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    aria-hidden='true'
                >
                    <ChevronDown className='size-4' />
                </motion.span>
            </div>
        </section>
    );
};
