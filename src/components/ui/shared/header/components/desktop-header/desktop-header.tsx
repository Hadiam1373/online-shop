'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import React from 'react';
import { Basket } from './components/basket.tsx/basket';
import { Login } from '@/components/ui/shared/header/components/desktop-header/components/login';
import { useGetCategories } from '@/lib/api/categories/categories.query';
import { useActiveCategory } from '../use-active-category';
import { ChevronDown } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const NAV_LINKS = [
    { href: '/', label: 'صفحه اصلی' },
    { href: '/articles', label: 'راهنمای خرید و قطعات' },
    { href: '/products', label: 'قطعات پکیج' },
];

export const DesktopHeader: React.FC = () => {
    const pathname = usePathname();
    const { data: categories } = useGetCategories();
    const { activeCategoryId, setActiveCategoryId } = useActiveCategory();

    return (
        <header className='w-full border-b border-border bg-background/80 backdrop-blur-md supports-backdrop-blur:bg-background/60'>
            <div className='flex h-20 items-center gap-4 px-4 lg:gap-6 lg:px-8'>
                <Link href='/' className='flex shrink-0 items-center gap-2 text-primary'>
                    <Image
                        src='/image/thermopart-logo-square.png'
                        alt='لوگوی ترموپارت'
                        width={48}
                        height={48}
                        className='size-11 rounded-xl object-contain'
                        priority
                    />
                    <span className='flex flex-col leading-tight'>
                        <strong className='text-lg font-bold'>ترموپارت</strong>
                        <small className='text-[10px] text-muted-foreground'>قطعات پکیج دیواری</small>
                    </span>
                </Link>
                <nav
                    aria-label='دسته‌بندی محصولات و صفحات اصلی'
                    className='hidden min-w-0 flex-1 items-center gap-1 overflow-x-auto md:flex [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
                >
                    {NAV_LINKS.map(link => {
                        const isActive = pathname === link.href && (link.href !== '/products' || !activeCategoryId);
                        return (
                            <Button
                                key={link.href}
                                asChild
                                variant='ghost'
                                size='sm'
                                className={cn(
                                    'whitespace-nowrap rounded-full px-3 text-muted-foreground',
                                    isActive && 'bg-accent text-primary font-semibold',
                                )}
                            >
                                <Link
                                    href={link.href}
                                    onClick={() => link.href === '/products' && setActiveCategoryId('')}
                                >
                                    {link.label}
                                </Link>
                            </Button>
                        );
                    })}
                    {!!categories?.data?.length && (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant='ghost'
                                    size='sm'
                                    className={cn(
                                        'whitespace-nowrap rounded-full px-3 text-muted-foreground',
                                        activeCategoryId && 'bg-accent font-semibold text-primary',
                                    )}
                                >
                                    دسته‌بندی محصولات
                                    <ChevronDown className='size-4' aria-hidden='true' />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align='start' className='max-h-80 w-64'>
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
                    )}
                </nav>
                <div className='flex shrink-0 items-center justify-end gap-3'>
                    <Basket />
                    <Login />
                </div>
            </div>
        </header>
    );
};
