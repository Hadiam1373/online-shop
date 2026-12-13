'use client';

import { yupResolver } from '@hookform/resolvers/yup';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useGetCart } from '@/lib/api/cart/cart.query';
import { useGetProfile } from '@/lib/api/users/users.query';
import { createBasketInquiries, type InquiryItem, QuoteServiceError } from '@/lib/api/quote-service';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Typography } from '@/components/ui/typography';
import { Spinner } from '@/components/ui/spinner';
import { CheckoutFormValues, checkoutSchema } from './checkout.schema';
import { formatToman, getCurrentProductPrice } from '@/lib/pricing';
import { getProductImageSrc } from '@/lib/utils';

const QuoteCheckout = () => {
    const router = useRouter();
    const { data: cartData, isLoading: isCartLoading, isError: isCartError } = useGetCart();
    const { data: profile, isLoading: isProfileLoading, isError: isProfileError, refetch: refetchProfile } = useGetProfile();
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [isSubmittingInquiry, setIsSubmittingInquiry] = useState(false);
    const methods = useForm<CheckoutFormValues>({
        resolver: yupResolver(checkoutSchema),
        defaultValues: { customerName: '', customerPhone: '' },
    });

    useEffect(() => {
        if (!profile) return;
        methods.reset({
            customerName: [profile.firstName, profile.lastName].filter(Boolean).join(' '),
            customerPhone: profile.phone,
        });
    }, [methods, profile]);

    const items = cartData?.cart.cartItems ?? [];
    const currentSubtotal = useMemo(
        () => items.reduce((total, item) => total + getCurrentProductPrice(item.product) * item.quantity, 0),
        [items],
    );

    const onSubmit = async ({ customerName, customerPhone }: CheckoutFormValues) => {
        if (!cartData || items.length === 0) return;
        setSubmitError(null);
        setIsSubmittingInquiry(true);

        try {
            const inquiryItems: InquiryItem[] = items.map(item => {
                const image = item.product.images[0];
                const productImage = image
                    ? /^https?:\/\//i.test(image)
                        ? image
                        : new URL(getProductImageSrc(image), window.location.origin).toString()
                    : undefined;

                return {
                    productTitle: item.product.name,
                    productUrl: new URL(`/products/${encodeURIComponent(item.product.id)}`, window.location.origin).toString(),
                    ...(productImage ? { productImage } : {}),
                    qty: item.quantity,
                };
            });
            const result = await createBasketInquiries({
                customerName: customerName.trim(),
                customerPhone: customerPhone.replace(/[۰-۹]/g, digit => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit))).replace(/[٠-٩]/g, digit => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit))),
                items: inquiryItems,
            });

            if (result.inquiries.length === 0) {
                setSubmitError('هیچ استعلامی ثبت نشد. اطلاعات را بررسی و دوباره تلاش کنید.');
                return;
            }

            const codes = result.inquiries.map(inquiry => inquiry.shortCode).join(',');
            const failedCount = result.failures.length;
            router.push(`/inquiry/basket?codes=${encodeURIComponent(codes)}${failedCount ? `&failed=${failedCount}` : ''}`);
        } catch (error) {
            setSubmitError(
                error instanceof QuoteServiceError
                    ? error.message
                    : 'ثبت استعلام انجام نشد. لطفاً کمی بعد دوباره تلاش کنید.',
            );
        } finally {
            setIsSubmittingInquiry(false);
        }
    };

    if (isCartLoading || isProfileLoading) {
        return <div className='flex min-h-[50vh] items-center justify-center'><Spinner /></div>;
    }

    if (isCartError) {
        return (
            <div className='mx-auto mt-12 max-w-xl px-4 text-center'>
                <Typography variant='subtitle1' weight='bold'>دریافت سبد خرید ممکن نشد</Typography>
                <Typography className='mt-2 text-muted-foreground'>لطفاً دوباره تلاش کنید یا به سبد خرید برگردید.</Typography>
                <Button asChild className='mt-4'><Link href='/cart'>بازگشت به سبد خرید</Link></Button>
            </div>
        );
    }

    if (isProfileError || !profile) {
        return (
            <div className='mx-auto mt-12 max-w-xl px-4 text-center'>
                <Typography variant='subtitle1' weight='bold'>دریافت اطلاعات حساب ممکن نشد</Typography>
                <Button className='mt-4' onClick={() => void refetchProfile()}>تلاش دوباره</Button>
            </div>
        );
    }

    if (!cartData || items.length === 0) {
        return (
            <div className='mx-auto mt-12 max-w-xl px-4 text-center'>
                <Typography variant='subtitle1' weight='bold'>سبد خرید شما خالی است</Typography>
                <Button asChild className='mt-4'><Link href='/products'>مشاهده محصولات</Link></Button>
            </div>
        );
    }

    const quantityCount = items.reduce((total, item) => total + item.quantity, 0);

    return (
        <form
            onSubmit={methods.handleSubmit(onSubmit)}
            className='mx-auto mt-8 grid w-full max-w-[1280px] grid-cols-1 gap-6 px-4 md:grid-cols-3 md:px-6 lg:px-8'
        >
            <div className='flex flex-col gap-6 md:col-span-2'>
                <div>
                    <Typography as='h1' variant='subtitle1' md-variant='h6' weight='bold'>استعلام قیمت دقیق سبد خرید</Typography>
                    <Typography variant='body2' className='mt-1 text-muted-foreground'>
                        قیمت روز فروشگاه برای برآورد نمایش داده شده است؛ مبلغ قطعی هر کالا را فروشنده تأیید می‌کند.
                    </Typography>
                </div>

                {submitError && (
                    <Card role='alert' className='border border-destructive/40 p-4'>
                        <Typography className='text-destructive'>{submitError}</Typography>
                    </Card>
                )}

                <Card className='gap-5 p-5'>
                    <Typography variant='body1' weight='bold'>اطلاعات دریافت پیش‌فاکتور</Typography>
                    <Input
                        {...methods.register('customerName')}
                        label='نام و نام خانوادگی'
                        placeholder='نام گیرنده'
                        autoComplete='name'
                        error={methods.formState.errors.customerName?.message}
                    />
                    <Input
                        {...methods.register('customerPhone')}
                        label='شماره موبایل برای دریافت پیامک'
                        type='tel'
                        dir='ltr'
                        inputMode='tel'
                        placeholder='09123456789'
                        autoComplete='tel'
                        error={methods.formState.errors.customerPhone?.message}
                    />
                    <Typography variant='caption' className='text-muted-foreground'>
                        پس از اعلام قیمت توسط فروشنده، لینک پرداخت زمان‌دار به این شماره پیامک می‌شود.
                    </Typography>
                </Card>

                <Card className='gap-4 p-5'>
                    <Typography variant='body1' weight='bold'>اقلام درخواستی</Typography>
                    {items.map(item => {
                        const unitPrice = getCurrentProductPrice(item.product);
                        return (
                            <div key={item.id} className='flex flex-col gap-1 border-b border-border pb-3 last:border-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between'>
                                <Typography variant='body2' weight='bold'>{item.product.name} × {item.quantity.toLocaleString('fa-IR')}</Typography>
                                <Typography variant='body2' className='text-muted-foreground'>
                                    {formatToman(unitPrice)} هر عدد · جمع فعلی {formatToman(unitPrice * item.quantity)}
                                </Typography>
                            </div>
                        );
                    })}
                </Card>
            </div>

            <Card className='h-fit gap-4 p-5 md:sticky md:top-28 md:col-span-1'>
                <Typography variant='body1' weight='bold'>خلاصه سبد خرید</Typography>
                <div className='flex items-center justify-between gap-2'>
                    <Typography variant='body2' className='text-muted-foreground'>تعداد کالا</Typography>
                    <Typography variant='body2' weight='bold'>{quantityCount.toLocaleString('fa-IR')}</Typography>
                </div>
                <div className='flex items-center justify-between gap-2 border-t border-border pt-4'>
                    <Typography variant='body2' weight='bold'>جمع فعلی (غیرقطعی)</Typography>
                    <Typography variant='body2' weight='bold' className='text-primary'>{formatToman(currentSubtotal)}</Typography>
                </div>
                <Typography variant='caption' className='text-muted-foreground'>
                    این مبلغ برای اطلاع است و مبلغ پرداخت پس از تأیید فروشنده مشخص می‌شود.
                </Typography>
                <Button type='submit' size='lg' disabled={isSubmittingInquiry}>
                    {isSubmittingInquiry ? 'در حال ثبت استعلام…' : 'ثبت استعلام قیمت دقیق'}
                </Button>
                <Button asChild variant='outline'><Link href='/cart'>بازگشت به سبد خرید</Link></Button>
            </Card>
        </form>
    );
};

export default QuoteCheckout;
