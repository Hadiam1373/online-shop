'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Typography } from '@/components/ui/typography';
import { Spinner } from '@/components/ui/spinner';
import { useGetCart, useClearCart } from '@/lib/api/cart/cart.query';
import { useGetProfile } from '@/lib/api/users/users.query';
import { useCreateOrder } from '@/lib/api/orders/orders.query';
import { useStartZarinpalPayment } from '@/lib/api/zarinpal/zarinpal.query';
import { formatToman, getCurrentProductPrice } from '@/lib/pricing';
import { toast } from 'sonner';
import Link from 'next/link';
import { useQueryClient } from '@tanstack/react-query';
import { Textarea } from '@/components/ui/textarea';

const AddressMap = dynamic(() => import('./AddressMap'), { ssr: false });

export default function CheckoutPage() {
    const queryClient = useQueryClient();
    const { data: cartData, isLoading } = useGetCart();
    const { data: profile, isLoading: isProfileLoading } = useGetProfile();
    const createOrder = useCreateOrder();
    const startPayment = useStartZarinpalPayment();
    const clearCart = useClearCart();
    const [error, setError] = useState('');
    const [form, setForm] = useState({
        firstName: '',
        lastName: '',
        province: '',
        city: '',
        address: '',
        postalCode: '',
        deliveryNotes: '',
        houseNumber: '',
        floor: '',
        unit: '',
        shippingMethod: '' as '' | 'TIPAX' | 'PICKUP' | 'BAR' | 'CHAPAR',
        latitude: undefined as number | undefined,
        longitude: undefined as number | undefined,
    });

    useEffect(() => {
        if (!profile) return;
        const province = profile.province ?? '';
        setForm(current => ({
            ...current,
            firstName: profile.firstName ?? '',
            lastName: profile.lastName ?? '',
            province,
            city: profile.city ?? '',
            address: profile.address ?? '',
            postalCode: profile.postalCode ?? '',
            deliveryNotes: profile.deliveryNotes ?? '',
            houseNumber: (profile as { houseNumber?: string }).houseNumber ?? '',
            floor: (profile as { floor?: string }).floor ?? '',
            unit: (profile as { unit?: string }).unit ?? '',
            shippingMethod: '',
            latitude: (profile as { latitude?: number }).latitude,
            longitude: (profile as { longitude?: number }).longitude,
        }));
    }, [profile]);

    const updateField = (field: keyof typeof form, value: string) => {
        setForm(current => ({ ...current, [field]: value }));
    };

    const handleLocationSelected = useCallback(
        (location: {
            latitude: number;
            longitude: number;
            address: string;
            province?: string;
            city?: string;
            postalCode?: string;
            houseNumber?: string;
        }) => {
            setForm(current => ({
                ...current,
                latitude: location.latitude,
                longitude: location.longitude,
                address: location.address || current.address,
                province: location.province || current.province,
                city: location.city || current.city,
                postalCode: location.postalCode || current.postalCode,
                houseNumber: location.houseNumber || current.houseNumber,
            }));
        },
        [],
    );

    if (isLoading || isProfileLoading) {
        return (
            <div className='flex min-h-[50vh] items-center justify-center'>
                <Spinner />
            </div>
        );
    }

    const items = cartData?.cart.cartItems ?? [];
    if (items.length === 0) {
        return (
            <div className='mx-auto mt-12 max-w-xl px-4 text-center'>
                <Typography variant='subtitle1' weight='bold'>
                    سبد خرید شما خالی است
                </Typography>
                <Button asChild className='mt-4'>
                    <Link href='/products'>مشاهده محصولات</Link>
                </Button>
            </div>
        );
    }

    const subtotal = items.reduce((total, item) => total + getCurrentProductPrice(item.product) * item.quantity, 0);
    const shippingCosts: Record<Exclude<typeof form.shippingMethod, ''>, number> = {
        TIPAX: 20000,
        PICKUP: 0,
        BAR: 295000,
        CHAPAR: 25000,
    };
    const shippingCost = form.shippingMethod ? shippingCosts[form.shippingMethod] : 0;
    const estimatedTotal = subtotal * 1.1 + shippingCost;
    const shippingLabel =
        form.shippingMethod === 'TIPAX'
            ? 'تیپاکس'
            : form.shippingMethod === 'PICKUP'
              ? 'تحویل حضوری'
              : form.shippingMethod === 'BAR'
                ? 'ارسال باربری'
                : form.shippingMethod === 'CHAPAR'
                  ? 'ارسال چاپار'
                  : 'انتخاب نشده';

    const submit = async (event: FormEvent) => {
        event.preventDefault();
        setError('');

        if (
            !form.firstName.trim() ||
            !form.lastName.trim() ||
            !form.province.trim() ||
            !form.city.trim() ||
            !form.address.trim() ||
            !form.houseNumber.trim() ||
            !form.postalCode.trim()
        ) {
            setError('لطفاً تمام مشخصات تحویل، شامل پلاک و کد پستی، را کامل کنید.');
            return;
        }
        const shippingMethod = form.shippingMethod;
        if (!shippingMethod) {
            setError('لطفاً نحوه ارسال را انتخاب کنید.');
            return;
        }

        try {
            const result = await createOrder.mutateAsync({ ...form, shippingMethod });
            await clearCart.mutateAsync();
            await queryClient.invalidateQueries({ queryKey: ['cart'] });
            const payment = await startPayment.mutateAsync({ orderId: result.order.id });
            if (!payment.paymentUrl) {
                throw new Error('Payment provider did not return a payment URL');
            }
            toast.success('سفارش ثبت شد؛ در حال انتقال به درگاه پرداخت.');
            window.location.assign(payment.paymentUrl);
        } catch (submitError) {
            const message =
                submitError && typeof submitError === 'object' && 'response' in submitError
                    ? (submitError as { response?: { data?: { error?: string } } }).response?.data?.error
                    : undefined;
            setError(message || 'ثبت سفارش انجام نشد. دوباره تلاش کنید.');
        }
    };

    return (
        <form onSubmit={submit} className='mx-auto mt-8 grid w-full max-w-[1280px] grid-cols-1 gap-6 px-4 md:grid-cols-3 md:px-6 lg:px-8'>
            <div className='flex flex-col gap-6 md:col-span-2'>
                <Typography as='h1' variant='subtitle1' md-variant='h6' weight='bold'>
                    اطلاعات تحویل سفارش
                </Typography>
                {error && (
                    <Card role='alert' className='border border-destructive/40 p-4'>
                        <Typography className='text-destructive'>{error}</Typography>
                    </Card>
                )}
                <Card className='grid gap-4 p-5 sm:grid-cols-2'>
                    <Input label='نام' value={form.firstName} onChange={event => updateField('firstName', event.target.value)} />
                    <Input label='نام خانوادگی' value={form.lastName} onChange={event => updateField('lastName', event.target.value)} />
                    <Input label='استان' value={form.province} onChange={event => updateField('province', event.target.value)} />
                    <Input label='شهر' value={form.city} onChange={event => updateField('city', event.target.value)} />
                    <Input label='کد پستی' value={form.postalCode} onChange={event => updateField('postalCode', event.target.value)} />
                    <Input label='پلاک' value={form.houseNumber} onChange={event => updateField('houseNumber', event.target.value)} />
                    <Input label='طبقه' value={form.floor} onChange={event => updateField('floor', event.target.value)} />
                    <Input label='واحد' value={form.unit} onChange={event => updateField('unit', event.target.value)} />
                    <Input
                        label='توضیحات تحویل'
                        value={form.deliveryNotes}
                        onChange={event => updateField('deliveryNotes', event.target.value)}
                        className='sm:col-span-2'
                    />
                    <div className='sm:col-span-2'>
                        <Textarea label='نشانی کامل' value={form.address} onChange={event => updateField('address', event.target.value)} />
                    </div>
                    <div className='sm:col-span-2'>
                        <Typography variant='body2' weight='bold' className='mb-2 block'>
                            انتخاب محل دقیق تحویل روی نقشه
                        </Typography>
                        <AddressMap latitude={form.latitude} longitude={form.longitude} onLocationSelected={handleLocationSelected} />
                    </div>
                    <div className='sm:col-span-2'>
                        <label className='mb-2 block text-sm font-medium'>نحوه ارسال</label>
                        <div className='grid gap-3 sm:grid-cols-2'>
                            {(
                                [
                                    [
                                        'TIPAX',
                                        'تیپاکس',
                                        '۲۰٬۰۰۰ تومان',
                                        'بعد از تایید نهایی قابل واریز است. هزینه ارسال پس‌کرایه است و هزینه دریافتی، هزینه بسته‌بندی می‌باشد. مخصوص کالاهای سبک. شماره کارت سوال شود. لطفاً قوانین ارسال را حتماً مطالعه فرمایید. شماره بخش پردازش: ۰۹۱۲۲۲۸۲۰۹۷',
                                    ],
                                    [
                                        'PICKUP',
                                        'تحویل حضوری',
                                        '',
                                        'بعد از تایید واریز شود. شماره تماس پشتیبانی: ۰۹۳۰۱۹۰۲۵۲۲. زمان تحویل باید سوال شود.',
                                    ],
                                    [
                                        'BAR',
                                        'ارسال باربری',
                                        '۲۹۵٬۰۰۰ تومان',
                                        'برای خریدهای با وزن زیاد، ارسال باربری برای تمام استان‌ها. همیشه شماره کارت برای واریز سوال شود و بعد از تایید، واریز انجام شود. هزینه شهری به عهده مشتری است و بار پس‌کرایه است. فقط خریدهای بالای ۲۰۰ میلیون تومان شامل تخفیف شهری می‌شوند.',
                                    ],
                                    [
                                        'CHAPAR',
                                        'ارسال چاپار',
                                        '۲۵٬۰۰۰ تومان',
                                        'ارسال از طریق چاپار؛ هزینه پس‌کرایه است و هزینه دریافتی، هزینه بسته‌بندی است.',
                                    ],
                                ] as const
                            ).map(([value, title, price, description]) => (
                                <label key={value} className='flex cursor-pointer gap-3 rounded-md border p-3'>
                                    <input
                                        type='radio'
                                        name='shippingMethod'
                                        checked={form.shippingMethod === value}
                                        onChange={() => updateField('shippingMethod', value)}
                                    />
                                    <span>
                                        <span className='block font-medium'>{title}</span>
                                        {price && <span className='block text-sm text-primary'>{price}</span>}
                                        <span className='mt-1 block text-xs leading-5 text-muted-foreground'>{description}</span>
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>
                </Card>
            </div>

            <Card className='h-fit gap-4 p-5 md:sticky md:top-28'>
                <Typography variant='body1' weight='bold'>
                    خلاصه سفارش
                </Typography>
                {items.map(item => (
                    <div key={item.id} className='flex items-center justify-between border-b border-border pb-3 last:border-0'>
                        <Typography variant='body2'>
                            {item.product.name} × {item.quantity.toLocaleString('fa-IR')}
                        </Typography>
                        <Typography variant='body2' weight='bold'>
                            {formatToman(getCurrentProductPrice(item.product) * item.quantity)}
                        </Typography>
                    </div>
                ))}
                <div className='flex items-center justify-between border-t border-border pt-4'>
                    <Typography variant='body2' weight='bold'>
                        جمع کل
                    </Typography>
                    <Typography variant='body2' weight='bold' className='text-primary'>
                        {formatToman(subtotal)}
                    </Typography>
                </div>
                <div className='rounded-md border p-3'>
                    <Typography variant='body2' weight='bold'>
                        فاکتور نهایی
                    </Typography>
                    <Typography variant='body2' className='mt-2 block'>
                        نحوه ارسال: {shippingLabel}
                    </Typography>
                    <Typography variant='body2' className='block'>
                        هزینه ارسال/بسته‌بندی: {formatToman(shippingCost)}
                    </Typography>
                    <Typography variant='body2' weight='bold' className='mt-2 block'>
                        مبلغ تقریبی قابل پرداخت: {formatToman(estimatedTotal)}
                    </Typography>
                </div>
                <Button type='submit' size='lg' disabled={createOrder.isPending || clearCart.isPending || startPayment.isPending}>
                    {createOrder.isPending || startPayment.isPending ? 'در حال پردازش…' : 'ثبت و پرداخت سفارش'}
                </Button>
                <Button asChild variant='outline'>
                    <Link href='/cart'>بازگشت به سبد خرید</Link>
                </Button>
            </Card>
        </form>
    );
}
