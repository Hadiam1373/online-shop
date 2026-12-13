'use client';
import { User } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/providers/auth-context';
import { useLogout } from '@/hooks/usePermission';

export const Profile: React.FC = () => {
    const navigate = useRouter();
    const { isAuthenticated, role } = useAuth();
    const { logout } = useLogout();

    if (!isAuthenticated) return null;
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button
                    type='button'
                    aria-label='باز کردن منوی حساب کاربری'
                    className='rounded-full p-2 text-foreground transition-colors hover:bg-accent hover:text-primary cursor-pointer'
                >
                    <User className='size-5 md:size-6' />
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuGroup>
                    <DropdownMenuLabel>حساب کاربری من</DropdownMenuLabel>
                    {(role === 'USER' || role === null) && (
                        <>
                            <DropdownMenuItem onClick={() => navigate.push('/user-dashboard')}>پروفایل</DropdownMenuItem>
                            {role === 'USER' && (
                                <>
                                    <DropdownMenuItem onClick={() => navigate.push('/user-dashboard/whishlist')}>
                                        علاقه‌مندی‌ها
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => navigate.push('/user-dashboard/orders')}>
                                        سفارشات
                                    </DropdownMenuItem>
                                </>
                            )}
                        </>
                    )}

                    {(role === 'ADMIN' || role === 'OPERATOR') && (
                        <>
                            <DropdownMenuItem onClick={() => navigate.push('/admin-dashboard')}>پنل مدیریت</DropdownMenuItem>
                        </>
                    )}
                    <DropdownMenuItem onClick={() => logout()}>خروج از حساب</DropdownMenuItem>
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};
