'use client';
import { ChevronDown, Home, LayoutGrid, MenuIcon, ShoppingBag, ShoppingCart, UserRound, BookOpen } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import React from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from '@/components/ui/sheet';
import { useGetCart } from '@/lib/api/cart/cart.query';
import { useGetCategories } from '@/lib/api/categories/categories.query';
import { cn } from '@/lib/utils';
import { Login } from '@/components/ui/shared/header/components/desktop-header/components/login';
import { useActiveCategory } from '../use-active-category';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const NAV_LINKS = [
    { href: '/', label: 'صفحه اصلی', icon: Home },
    { href: '/articles', label: 'راهنمای خرید و قطعات', icon: BookOpen },
    { href: '/products', label: 'قطعات پکیج', icon: LayoutGrid },
    { href: '/cart', label: 'سبد خرید', icon: ShoppingCart },
    { href: '/user-dashboard', label: 'حساب کاربری', icon: UserRound },
];

const BOTTOM_NAV_LINKS = [
    { href: '/', label: 'خانه', icon: Home },
    { href: '/user-dashboard', label: 'پروفایل', icon: UserRound },
    { href: '/products', label: 'محصولات', icon: LayoutGrid },
    { href: '/user-dashboard/orders', label: 'سفارشات', icon: ShoppingBag },
];

export const MobileHeader: React.FC = () => {
    const { data } = useGetCart();
    const { data: categories } = useGetCategories();
    const pathname = usePathname();
    const { activeCategoryId, setActiveCategoryId } = useActiveCategory();
    const isBottomNavActive = (href: string) => {
        if (href === '/') return pathname === '/';
        if (href === '/products') return pathname.startsWith('/products');
        if (href === '/user-dashboard') {
            return pathname.startsWith('/user-dashboard') && !pathname.startsWith('/user-dashboard/orders');
        }
        return pathname.startsWith(href);
    };

    return (
        <>
            <header className='w-full border-b border-border bg-background/90 backdrop-blur-md'>
                <div className='flex h-16 items-center justify-between px-4'>
                    <Link href='/' className='flex items-center gap-2 text-primary'>
                        <Image
                            src='/image/thermopart-logo-square.png'
                            alt='لوگوی ترموپارت'
                            width={40}
                            height={40}
                            className='size-9 rounded-lg object-contain'
                            priority
                        />
                        <span className='text-lg font-bold'>ترموپارت</span>
                    </Link>

                    <div className='flex items-center gap-1'>
                        <Link href='/cart' className='relative rounded-full p-2 text-foreground hover:bg-accent hover:text-primary'>
                            <ShoppingCart className='size-5' />
                            {data?.itemCount ? (
                                <span className='absolute -top-0.5 -right-0.5 bg-primary text-primary-foreground text-[10px] font-bold size-4 rounded-full flex items-center justify-center'>
                                    {data.itemCount.toLocaleString('fa')}
                                </span>
                            ) : null}
                        </Link>

                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant='ghost' size='icon' className='rounded-full'>
                                    <MenuIcon className='size-6' />
                                    <span className='sr-only'>باز کردن منو</span>
                                </Button>
                            </SheetTrigger>
                            <SheetContent side='right' className='flex flex-col'>
                                <SheetHeader>
                                    <SheetTitle>منو</SheetTitle>
                                    <SheetDescription>فروشگاه قطعات پکیج و شوفاژ دیواری</SheetDescription>
                                </SheetHeader>

                                <nav className='mt-2 flex flex-1 flex-col gap-1 overflow-y-auto px-4'>
                                    {NAV_LINKS.map(link => {
                                        const isActive = pathname === link.href && (link.href !== '/products' || !activeCategoryId);
                                        const Icon = link.icon;
                                        return (
                                            <Link
                                                key={link.href}
                                                href={link.href}
                                                className={cn(
                                                    'inline-flex min-h-9 w-full items-center justify-start gap-3 rounded-xl px-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground',
                                                    isActive && 'bg-accent font-semibold text-primary',
                                                )}
                                                onClick={() => link.href === '/products' && setActiveCategoryId('')}
                                            >
                                                <Icon aria-hidden='true' className='size-4' />
                                                {link.label}
                                                {link.href === '/cart' && data?.itemCount ? (
                                                    <span className='mr-auto text-xs text-primary'>
                                                        {data.itemCount.toLocaleString('fa')}
                                                    </span>
                                                ) : null}
                                            </Link>
                                        );
                                    })}
                                </nav>

                                <SheetFooter>
                                    <Login />
                                </SheetFooter>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
                {!!categories?.data?.length && (
                    <div className='border-t border-border/70 px-3 py-2'>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant='outline'
                                    size='sm'
                                    className='w-full justify-between rounded-full'
                                >
                                    <span className='truncate'>
                                        {categories.data.find(category => category.id === activeCategoryId)?.name ??
                                            'دسته‌بندی محصولات'}
                                    </span>
                                    <ChevronDown className='size-4' aria-hidden='true' />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align='start' className='max-h-72 w-[calc(100vw-1.5rem)]'>
                                {categories.data.map(category => (
                                    <DropdownMenuItem
                                        key={category.id}
                                        asChild
                                        className={cn(activeCategoryId === category.id && 'bg-accent text-primary')}
                                    >
                                        <Link
                                            href={`/products?categoryId=${encodeURIComponent(category.id)}`}
                                            aria-current={activeCategoryId === category.id ? 'page' : undefined}
                                            onClick={() => setActiveCategoryId(category.id)}
                                            className='w-full'
                                        >
                                            {category.name}
                                        </Link>
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                )}
            </header>
            <nav
                aria-label='ناوبری اصلی'
                className='fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(0,0,0,0.06)] backdrop-blur-md md:hidden'
            >
                <div className='grid min-h-16 grid-cols-4'>
                    {BOTTOM_NAV_LINKS.map(link => {
                        const isActive = isBottomNavActive(link.href);
                        const Icon = link.icon;

                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                aria-current={isActive ? 'page' : undefined}
                                onClick={() => link.href === '/products' && setActiveCategoryId('')}
                                className={cn(
                                    'flex min-h-16 flex-col items-center justify-center gap-1 text-[11px] transition-colors',
                                    isActive ? 'font-semibold text-primary' : 'text-muted-foreground hover:text-foreground',
                                )}
                            >
                                <Icon className={cn('size-5', isActive && 'stroke-[2.5]')} aria-hidden='true' />
                                <span>{link.label}</span>
                            </Link>
                        );
                    })}
                </div>
            </nav>
        </>
    );
};
