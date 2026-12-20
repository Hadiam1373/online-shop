import { Button } from '@/components/ui/button';
import { Typography } from '@/components/ui/typography';
import { IAdminProductResponse } from '@/lib/api/admin/admin.products.dto';
import { useRouter } from 'next/dist/client/components/navigation';
import { getProductImageSrc, handleProductImageError } from '@/lib/utils';
import { Eye } from 'lucide-react';
import styles from './product-cart.module.css';

interface ProductCartProps {
    products?: IAdminProductResponse[];
}

export const ProductCart = ({ products }: ProductCartProps) => {
    const router = useRouter();
    return (
        <>
            {products?.map(product => {
                const hasDiscount = Boolean(product.discountPrice && product.discountPrice < product.price);
                const discountPercent = hasDiscount ? Math.round(((product.price - product.discountPrice!) / product.price) * 100) : 0;
                const outOfStock = product.stock <= 0;

                return (
                    <article
                        key={product.id}
                        onClick={() => router.push(`/products/${product.id}`)}
                        className={`${styles['products__item']} transition-transform hover:-translate-y-1`}
                        role='button'
                        tabIndex={0}
                        onKeyDown={event => {
                            if (event.key === 'Enter' || event.key === ' ') {
                                event.preventDefault();
                                router.push(`/products/${product.id}`);
                            }
                        }}
                    >
                        <div className='relative overflow-hidden rounded-xl bg-muted'>
                            <img
                                src={getProductImageSrc(product.images?.[0])}
                                alt={product.name}
                                loading='lazy'
                                decoding='async'
                                onError={handleProductImageError}
                                className='aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.03]'
                            />

                            {hasDiscount && (
                                <span className='absolute top-2 right-2 rounded-full bg-destructive px-2.5 py-1 text-xs font-bold text-white shadow-sm'>
                                    {discountPercent.toLocaleString('fa')}٪ تخفیف
                                </span>
                            )}

                            {outOfStock && (
                                <div className='absolute inset-0 flex items-center justify-center bg-background/75 backdrop-blur-[2px]'>
                                    <span className='rounded-full bg-foreground px-3 py-1.5 text-xs font-bold text-background'>
                                        ناموجود
                                    </span>
                                </div>
                            )}
                        </div>

                        <Typography variant='body2' md-variant='body1' weight='bold' className='mt-3 line-clamp-2 min-h-10 leading-5 text-foreground'>
                            {product.name}
                        </Typography>

                        <div className='mt-auto flex flex-col gap-2 pt-1'>
                            <div className='flex min-h-7 items-center gap-2'>
                                <Typography variant='body1' weight='bold' className='text-primary'>
                                    {(hasDiscount ? product.discountPrice! : product.price).toLocaleString('fa')} تومان
                                </Typography>
                                {hasDiscount && (
                                    <Typography variant='caption' className='text-muted-foreground line-through'>
                                        {product.price.toLocaleString('fa')}
                                    </Typography>
                                )}
                            </div>
                        </div>

                        <Button
                            onClick={e => {
                                e.stopPropagation();
                                router.push(`/products/${product.id}`);
                            }}
                            variant='outline'
                            size='sm'
                            disabled={outOfStock}
                            className='mt-2 w-full gap-2'
                        >
                            <Eye className='size-4' />
                            مشاهده محصول
                        </Button>
                    </article>
                );
            })}
        </>
    );
};
