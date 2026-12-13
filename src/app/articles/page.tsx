import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Settings2, ShieldCheck, Wrench } from 'lucide-react';
import Header from '@/components/ui/shared/header/header';
import { absoluteSiteUrl, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
    title: 'راهنمای خرید و آشنایی با قطعات پکیج دیواری',
    description:
        'راهنمای تشخیص مدل پکیج، انتخاب قطعات سازگار و آشنایی با نکات ایمنی سرویس و تعمیر پکیج دیواری.',
    keywords: ['قطعات پکیج دیواری', 'راهنمای خرید قطعه پکیج', 'مدل پکیج', 'سرویس پکیج', 'قطعات شوفاژ دیواری'],
    ...(SITE_URL ? { alternates: { canonical: absoluteSiteUrl('/articles') } } : {}),
    openGraph: {
        title: 'راهنمای خرید و قطعات پکیج | ترموپارت',
        description: 'راهنمای انتخاب قطعات سازگار و نکات ایمنی پکیج دیواری.',
        locale: 'fa_IR',
        type: 'website',
        ...(SITE_URL ? { url: SITE_URL + '/articles' } : {}),
    },
};

const GUIDES = [
    {
        id: 'find-boiler-model',
        label: 'چطور مدل دقیق پکیج را پیدا کنیم؟',
        icon: BookOpen,
        paragraphs: [
            'برای انتخاب قطعه، ابتدا برند و مدل کامل دستگاه را از برچسب مشخصات روی بدنه یا دفترچه راهنما یادداشت کنید. در بعضی دستگاه‌ها، مدل‌های ظاهراً مشابه از قطعات متفاوتی استفاده می‌کنند.',
            'پیش از سفارش، شماره فنی قطعهٔ قبلی، شکل اتصالات و مشخصات درج‌شده در صفحهٔ محصول را با دستگاه خود تطبیق دهید. اگر برچسب ناخواناست یا از سازگاری مطمئن نیستید، از تعمیرکار مجاز یا پشتیبانی فروشگاه راهنمایی بگیرید.',
        ],
        tips: ['برند و مدل کامل دستگاه را ثبت کنید.', 'از قطعهٔ قبلی و برچسب آن عکس واضح بگیرید.', 'شباهت ظاهری را به‌تنهایی معیار سازگاری قرار ندهید.'],
    },
    {
        id: 'boiler-components',
        label: 'آشنایی با قطعات اصلی پکیج دیواری',
        icon: Settings2,
        paragraphs: [
            'پکیج دیواری از بخش‌های مختلفی مانند برد کنترل، پمپ، فن، حسگرها، شیرها و مبدل حرارتی تشکیل شده است. هر قطعه وظیفهٔ مشخصی دارد و نشانه‌های مشابه ممکن است علت‌های متفاوتی داشته باشند.',
            'کد خطا یا علائم دستگاه به‌تنهایی تشخیص قطعی خرابی یک قطعه نیست. پیش از خرید، نتیجهٔ عیب‌یابی سرویس‌کار و شماره فنی قطعه را با اطلاعات محصول تطبیق دهید تا از سفارش اشتباه جلوگیری شود.',
        ],
        tips: ['کد خطای دستگاه را یادداشت کنید.', 'برای تشخیص خرابی، به سرویس‌کار مجاز مراجعه کنید.', 'مشخصات و شماره فنی محصول را پیش از سفارش بررسی کنید.'],
    },
    {
        id: 'boiler-safety',
        label: 'نکات ایمنی هنگام سرویس پکیج',
        icon: ShieldCheck,
        paragraphs: [
            'پکیج با برق، گاز و آب کار می‌کند و تعمیر نادرست می‌تواند خطرآفرین باشد. بازکردن دستگاه، دست‌کاری سیم‌کشی، تنظیم شیر گاز یا تعمیر مشعل را به متخصص مجاز بسپارید.',
            'در صورت استشمام بوی گاز، از روشن‌کردن شعله یا کلیدهای برقی خودداری کنید، در صورت امکان شیر گاز را ببندید، محیط را ترک کنید و با امداد گاز یا خدمات اضطراری محل تماس بگیرید. برای سرویس دوره‌ای نیز از دستورالعمل سازنده پیروی کنید.',
        ],
        tips: ['پیش از هر سرویس، دستگاه را به متخصص بسپارید.', 'قطعات گاز و احتراق را خودتان باز یا تنظیم نکنید.', 'در صورت بوی گاز، محیط را ترک و با امداد گاز تماس بگیرید.'],
    },
];

export default function ArticlesPage() {
    const articleListStructuredData = SITE_URL
        ? {
              '@context': 'https://schema.org',
              '@type': 'CollectionPage',
              name: 'راهنمای خرید و قطعات پکیج ترموپارت',
              description: 'راهنماهای انتخاب قطعات سازگار و نکات ایمنی پکیج دیواری.',
              url: absoluteSiteUrl('/articles'),
              inLanguage: 'fa-IR',
              mainEntity: {
                  '@type': 'ItemList',
                  itemListElement: GUIDES.map((guide, index) => ({
                      '@type': 'ListItem',
                      position: index + 1,
                      item: {
                          '@type': 'Article',
                          headline: guide.label,
                          url: absoluteSiteUrl(`/articles#${guide.id}`),
                      },
                  })),
              },
          }
        : null;

    return (
        <>
            <Header />
            {articleListStructuredData && (
                <script
                    type='application/ld+json'
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(articleListStructuredData).replace(/</g, '\\u003c'),
                    }}
                />
            )}
            <main className='mx-auto flex max-w-[1080px] flex-col gap-8 px-4 py-8 md:gap-10 md:py-12 lg:px-8'>
                <header className='rounded-3xl bg-primary px-6 py-10 text-primary-foreground md:px-10 md:py-14'>
                    <span className='mb-4 inline-flex size-12 items-center justify-center rounded-2xl bg-white/15'>
                        <BookOpen className='size-6' aria-hidden='true' />
                    </span>
                    <h1 className='text-3xl font-bold leading-relaxed md:text-4xl'>راهنمای خرید و قطعات پکیج دیواری</h1>
                    <p className='mt-3 max-w-3xl text-sm leading-8 text-primary-foreground/85 md:text-base'>
                        راهنمای انتخاب قطعهٔ سازگار، آشنایی با اجزای پکیج و نکات ایمنی. عیب‌یابی، نصب و تعمیر دستگاه را همیشه به سرویس‌کار
                        مجاز بسپارید.
                    </p>
                </header>

                <nav aria-label='فهرست راهنماها' className='rounded-2xl border border-border bg-card p-5 md:p-6'>
                    <h2 className='text-lg font-bold text-foreground'>فهرست راهنماها</h2>
                    <ul className='mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3'>
                        {GUIDES.map(guide => {
                            const Icon = guide.icon;
                            return (
                                <li key={guide.id}>
                                    <a
                                        href={`#${guide.id}`}
                                        className='flex h-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-primary'
                                    >
                                        <Icon className='size-4 shrink-0 text-primary' aria-hidden='true' />
                                        {guide.label}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                {GUIDES.map(guide => {
                    const Icon = guide.icon;
                    return (
                        <article key={guide.id} id={guide.id} className='scroll-mt-28 rounded-3xl border border-border bg-card p-5 md:p-8'>
                            <div className='mb-5 flex items-center gap-3'>
                                <span className='flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary'>
                                    <Icon className='size-5' aria-hidden='true' />
                                </span>
                                <p className='text-sm font-medium text-muted-foreground'>راهنمای قطعات پکیج</p>
                            </div>
                            <h2 className='text-2xl font-bold leading-relaxed text-foreground md:text-3xl'>{guide.label}</h2>
                            {guide.paragraphs.map(paragraph => (
                                <p key={paragraph} className='mt-4 leading-8 text-muted-foreground'>
                                    {paragraph}
                                </p>
                            ))}
                            <ul className='mt-5 list-disc space-y-2 pr-6 leading-8 text-muted-foreground marker:text-primary'>
                                {guide.tips.map(tip => (
                                    <li key={tip}>{tip}</li>
                                ))}
                            </ul>
                        </article>
                    );
                })}

                <aside className='flex flex-col items-start justify-between gap-4 rounded-2xl bg-accent/60 p-5 sm:flex-row sm:items-center md:p-6'>
                    <div>
                        <h2 className='text-lg font-bold text-foreground'>قطعهٔ موردنیازت را پیدا کن</h2>
                        <p className='mt-1 text-sm leading-7 text-muted-foreground'>مشخصات قطعات پکیج و شوفاژ دیواری را بررسی کن.</p>
                    </div>
                    <Link
                        href='/products'
                        className='inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90'
                    >
                        مشاهدهٔ قطعات
                        <ArrowLeft className='size-4' aria-hidden='true' />
                    </Link>
                </aside>
            </main>
        </>
    );
}
