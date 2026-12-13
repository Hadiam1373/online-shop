import { Typography } from '@/components/ui/typography';

const BRANDS = ['پمپ سیرکولاتور', 'برد کنترل', 'سنسور NTC', 'شیر سه‌راهه', 'فن دودکش', 'پرشر سوئیچ', 'مبدل حرارتی', 'شیر گاز', 'الکترود جرقه', 'منبع انبساط'];

export const BrandsMarquee = () => {
    const items = [...BRANDS, ...BRANDS];

    return (
        <section className='border-y border-border bg-muted/30 py-8'>
            <Typography variant='caption' className='mb-4 block text-center text-muted-foreground'>
                آشنایی با گروه‌های اصلی قطعات پکیج
            </Typography>
            <div className='relative overflow-hidden'>
                <div className='flex w-max gap-3 animate-marquee'>
                    {items.map((brand, i) => (
                        <span
                            key={`${brand}-${i}`}
                            className='shrink-0 rounded-full border border-border bg-card px-5 py-2 text-sm font-medium text-foreground'
                        >
                            {brand}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};
