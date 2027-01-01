'use client';

import { Button } from '@/components/ui/button';
import { motion, useReducedMotion } from 'motion/react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ChevronDown, ShieldCheck, Wrench } from 'lucide-react';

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

                    <motion.h2
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, delay: 0.22 }}
                        className='text-4xl font-bold leading-[1.35] text-foreground md:text-5xl lg:text-6xl'
                    >
                        پکیجان ، جانِ دوباره برای پکیج شما
                    </motion.h2>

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
                            <Button
                                size='lg'
                                className='rounded-full px-8 gap-2 transition-transform hover:scale-[1.03] active:scale-[0.98]'
                            >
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
                        className='relative w-full max-w-[470px] overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl shadow-primary/20 ring-8 ring-white/70 md:max-w-[560px]'
                    >
                        <Image
                            src='/image/heating-boiler-parts.webp'
                            alt='پکیج و قطعات پکیج دیواری'
                            width={1408}
                            height={864}
                            sizes='(max-width: 768px) calc(100vw - 2rem), 560px'
                            priority
                            className='h-auto w-full object-contain'
                        />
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
