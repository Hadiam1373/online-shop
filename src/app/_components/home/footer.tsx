import Link from 'next/link';
import Image from 'next/image';
import { Typography } from '@/components/ui/typography';
import { Headset } from 'lucide-react';

const LINKS = [
    { href: '/', label: 'صفحه اصلی' },
    { href: '/products', label: 'قطعات پکیج' },
    { href: '/cart', label: 'سبد خرید' },
    { href: '/user-dashboard', label: 'حساب کاربری' },
];

export const HomeFooter = () => {
    return (
        <footer className='border-t border-border bg-muted/30'>
            <div className='mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-3 lg:px-8'>
                <div className='flex flex-col items-start gap-3'>
                    <span className='flex items-center gap-2 text-2xl font-bold text-primary'>
                        <Image src='/image/thermopart-logo-square.png' alt='لوگوی ترموپارت' width={48} height={48} className='size-12 rounded-lg object-contain' />
                        ترموپارت
                    </span>
                    <Typography variant='body2' className='text-muted-foreground'>
                        فروشگاه قطعات پکیج و شوفاژ دیواری؛ مشخصات فنی را بررسی کن و قطعهٔ سازگار با دستگاهت را انتخاب کن.
                    </Typography>
                </div>

                <div className='flex flex-col gap-2'>
                    <Typography variant='body2' weight='bold' className='text-foreground'>
                        دسترسی سریع
                    </Typography>
                    {LINKS.map(link => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className='text-sm text-muted-foreground transition-colors hover:text-primary'
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                <div className='flex flex-col gap-2'>
                    <Typography variant='body2' weight='bold' className='text-foreground'>
                        راهنمای خرید
                    </Typography>
                    <Link href='/articles' className='flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary'>
                        <Headset className='size-4 text-primary' />
                        نکته‌های انتخاب قطعه و ایمنی
                    </Link>
                    <Typography variant='caption' className='mt-1 text-muted-foreground'>
                        برای نصب و تعمیر دستگاه از سرویس‌کار مجاز کمک بگیرید.
                    </Typography>
                </div>
            </div>

            <div className='border-t border-border py-4 text-center'>
                <Typography variant='caption' className='text-muted-foreground'>
                    © {new Date().getFullYear()} ترموپارت — فروشگاه قطعات پکیج دیواری
                </Typography>
            </div>
        </footer>
    );
};
