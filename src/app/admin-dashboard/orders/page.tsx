'use client';
import { OrderModel, OrderStatusBadge } from '@/app/admin-dashboard/orders/orders.model';
import { HeaderTitle } from '@/components';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { DesktopTable } from '@/components/ui/table/desktop-table';
import { MobileCardTable } from '@/components/ui/table/mobile-table';
import styles from '../admin-dashboard.module.css';
import { formatToman } from '@/lib/pricing';

const shortOrderId = (id: string) => (id.length > 8 ? `${id.slice(0, 8)}…` : id);

export default function OrdersPage() {
    const { orders, isLoading, changeStatus, rows } = OrderModel();

    return (
        <div className={styles['form_wrapper']}>
            <HeaderTitle title='سفارشات' />

            <DesktopTable
                head={['شماره سفارش', 'محصولات', 'تعداد', 'قیمت اقلام', 'گیرنده', 'شماره تماس', 'نشانی تحویل', 'مبلغ کل', 'وضعیت', 'اقدامات']}
                isLoading={isLoading}
                isShowEmptyState={!orders?.data.length}
                body={
                    <tbody>
                        {orders?.data.map(o => (
                            <tr key={o.id} className='border-t border-border'>
                                <td className='py-2'>
                                    <span title={o.id} className='cursor-help whitespace-nowrap font-mono'>
                                        {shortOrderId(o.id)}
                                    </span>
                                </td>
                                <td className='max-w-56 py-2'>
                                    <div className='flex flex-col gap-1'>
                                        {o.orderItems?.length ? (
                                            o.orderItems.map(item => (
                                                <span key={item.id}>{item.product?.name || 'محصول حذف‌شده'}</span>
                                            ))
                                        ) : (
                                            <span>---</span>
                                        )}
                                    </div>
                                </td>
                                <td className='py-2'>
                                    <div className='flex flex-col gap-1'>
                                        {o.orderItems?.length ? o.orderItems.map(item => <span key={item.id}>{item.quantity}</span>) : '---'}
                                    </div>
                                </td>
                                <td className='py-2 whitespace-nowrap'>
                                    <div className='flex flex-col gap-1'>
                                        {o.orderItems?.length ? (
                                            o.orderItems.map(item => (
                                                <span key={item.id}>{formatToman(item.price * item.quantity)}</span>
                                            ))
                                        ) : (
                                            <span>---</span>
                                        )}
                                    </div>
                                </td>
                                <td className='py-2'>{[o.recipientFirstName, o.recipientLastName].filter(Boolean).join(' ') || '---'}</td>
                                <td className='py-2'>{o.recipientPhone || '---'}</td>
                                <td className='max-w-64 py-2'>
                                    {[o.province, o.city, o.address, o.postalCode].filter(Boolean).join('، ') || '---'}
                                </td>
                                <td className='py-2 whitespace-nowrap'>{formatToman(o.total)}</td>
                                <td className='py-2'>
                                    <OrderStatusBadge status={o.status} />
                                </td>
                                <td className='py-2'>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant='outline' size='sm'>
                                                عملیات
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent>
                                            <DropdownMenuGroup>
                                                <DropdownMenuItem onClick={() => changeStatus(o.id, 'SHIPPED')}>ارسال </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => changeStatus(o.id, 'PAID')}>پرداخت </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => changeStatus(o.id, 'PENDING')}>
                                                    در انتظار پرداخت{' '}
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => changeStatus(o.id, 'DELIVERED')}>
                                                    تحویل داده شده
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => changeStatus(o.id, 'CANCELLED')}>لغو</DropdownMenuItem>
                                            </DropdownMenuGroup>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                }
            />

            <MobileCardTable data={rows} loading={isLoading} emptyText='سفارشی موجود نیست' />
        </div>
    );
}
