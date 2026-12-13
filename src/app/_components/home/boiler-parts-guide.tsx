import Link from 'next/link';
import { ArrowLeft, CircuitBoard, Fan, Flame, Gauge, Settings2 } from 'lucide-react';
import { Typography } from '@/components/ui/typography';

const GUIDES = [
    {
        icon: Gauge,
        title: 'پیش از خرید قطعه، مدل پکیج را پیدا کنید',
        text: 'مدل دقیق دستگاه را از برچسب مشخصات روی بدنه یا دفترچه راهنما بخوانید. نام برند به‌تنهایی برای تشخیص سازگاری کافی نیست؛ کد مدل و مشخصات فنی قطعه را هم با اطلاعات محصول تطبیق دهید.',
    },
    {
        icon: CircuitBoard,
        title: 'برد پکیج چه زمانی باید بررسی شود؟',
        text: 'خطاهای دستگاه همیشه به معنی خرابی برد نیستند و ممکن است از سنسورها، اتصالات یا بخش‌های دیگر باشند. پیش از سفارش برد، کد خطا و مدل دستگاه را بررسی کنید و عیب‌یابی و نصب را به تعمیرکار مجاز بسپارید.',
    },
    {
        icon: Flame,
        title: 'قطعات گاز و احتراق را خودتان تعمیر نکنید',
        text: 'شیر گاز، مشعل و اجزای احتراق با ایمنی دستگاه ارتباط مستقیم دارند. تعمیر، تنظیم یا تعویض این قطعات را به سرویس‌کار مجاز بسپارید و در صورت بوی گاز، دستگاه را خاموش کنید و با خدمات اضطراری گاز تماس بگیرید.',
    },
    {
        icon: Fan,
        title: 'برای انتخاب فن یا پمپ چه چیزهایی مهم است؟',
        text: 'ابعاد، شماره فنی، نوع اتصال و مدل‌های سازگار را با قطعهٔ قبلی یا دفترچه دستگاه تطبیق دهید. شباهت ظاهری به معنی سازگاری نیست؛ در صورت تردید، از تعمیرکار یا پشتیبانی فروشگاه راهنمایی بخواهید.',
    },
];

export const BoilerPartsGuide = () => (
    <section id='boiler-parts-guide' className='scroll-mt-28 bg-muted/30 py-16 md:py-20' aria-labelledby='boiler-parts-guide-title'>
        <div className='mx-auto max-w-[1280px] px-4 lg:px-8'>
            <header className='mx-auto mb-10 max-w-2xl text-center'>
                <span className='mx-auto mb-4 flex size-12 items-center justify-center rounded-2xl bg-accent text-primary'>
                    <Settings2 className='size-6' aria-hidden='true' />
                </span>
                <Typography
                    id='boiler-parts-guide-title'
                    as='h2'
                    variant='subtitle1'
                    md-variant='h5'
                    weight='bold'
                    className='text-foreground'
                >
                    راهنمای انتخاب قطعات پکیج
                </Typography>
                <Typography variant='body2' className='mt-3 leading-7 text-muted-foreground'>
                    نکته‌هایی برای تطبیق قطعه با مدل دستگاه و آشنایی با اجزای اصلی پکیج دیواری. تعمیر و نصب قطعات را به سرویس‌کار مجاز بسپارید.
                </Typography>
            </header>

            <div className='grid gap-4 sm:grid-cols-2 lg:gap-5'>
                {GUIDES.map(guide => {
                    const Icon = guide.icon;
                    return (
                        <article key={guide.title} className='rounded-2xl border border-border bg-card p-5 md:p-6'>
                            <span className='mb-4 flex size-10 items-center justify-center rounded-xl bg-accent text-primary'>
                                <Icon className='size-5' aria-hidden='true' />
                            </span>
                            <Typography as='h3' variant='body1' weight='bold' className='text-foreground'>
                                {guide.title}
                            </Typography>
                            <Typography variant='body2' className='mt-2 leading-7 text-muted-foreground'>
                                {guide.text}
                            </Typography>
                        </article>
                    );
                })}
            </div>

            <div className='mt-8 flex flex-wrap justify-center gap-3'>
                <Link
                    href='/products'
                    className='inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90'
                >
                    دیدن قطعات پکیج
                    <ArrowLeft className='size-4' aria-hidden='true' />
                </Link>
                <Link
                    href='/articles'
                    className='inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary'
                >
                    مطالعه همه مقاله‌ها
                    <ArrowLeft className='size-4' aria-hidden='true' />
                </Link>
            </div>
        </div>
    </section>
);
