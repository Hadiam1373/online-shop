import { Typography } from '@/components/ui/typography';
import type { IProduct } from '@/lib/api/products/products.dto';
import styles from './product-info.module.css';

export const ProductInfo = ({ product }: { product: IProduct }) => {
    const brandEntry = product?.attributes
        ? Object.entries(product.attributes).find(([key, value]) => {
            const normalizedKey = key.trim().toLowerCase();
            const hasBrandValue =
                typeof value === 'string'
                    ? value.trim().length > 0
                    : value !== null && value !== undefined;
            return (normalizedKey === 'brand' || normalizedKey === 'برند') && hasBrandValue;
        })
        : undefined;

    return (
        <div className={styles['product-detail__info']}>
            <Typography variant='caption' className='text-muted-foreground'>
                {product?.category?.name} / {product?.category?.description}
            </Typography>
            <Typography as='h1' variant='subtitle1' md-variant='h6' weight='bold' className='text-foreground'>
                {product?.name}
            </Typography>
            <Typography variant='body1' className='text-muted-foreground'>
                {product?.description}
            </Typography>
            {brandEntry && (
                <>
                    <Typography variant='body1' weight='bold' className='mt-2 text-foreground'>
                        ویژگی‌ها
                    </Typography>
                    <div className='flex flex-wrap items-center gap-2'>
                        <div className={styles['product-detail__info--property']}>
                            <Typography weight='bold' variant='body2'>
                                برند:
                            </Typography>
                            <Typography variant='body2' className='text-muted-foreground'>
                                {String(brandEntry[1])}
                            </Typography>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};
