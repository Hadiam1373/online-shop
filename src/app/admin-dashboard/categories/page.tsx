'use client';
import { HeaderTitle } from '@/components';
import { Button } from '@/components/ui/button';
import { DesktopTable } from '@/components/ui/table/desktop-table';
import { MobileCardTable } from '@/components/ui/table/mobile-table';
import styles from '../admin-dashboard.module.css';
import { useRouter } from 'next/navigation';
import { useCategoriesList } from './categories.model';

export default function CategoriesPage() {
    const router = useRouter();
    const { categories, isLoading, handleDelete, rows } = useCategoriesList();

    return (
        <div className={styles['form_wrapper']}>
            <HeaderTitle
                title='دسته‌بندی‌ها'
                children={<Button onClick={() => router.push('/admin-dashboard/categories/create')}>ایجاد دسته</Button>}
            />

            <DesktopTable
                head={['تصویر', 'نام', 'توضیحات', 'شناسه', 'اقدامات']}
                isLoading={isLoading}
                isShowEmptyState={!categories?.data?.length}
                body={
                    <tbody>
                        {categories?.data?.map(c => (
                            <tr key={c.id} className='border-t border-border'>
                                <td className='py-2'>
                                    {c.image ? <img src={c.image} alt={c.name} className='size-12 rounded-lg object-cover' /> : '---'}
                                </td>
                                <td className='py-2'>{c.name}</td>
                                <td className='py-2 text-muted-foreground'>{c.description ?? '---'}</td>
                                <td className='py-2 text-muted-foreground'>{c.id}</td>
                                <td className='py-2'>
                                    <div className='flex items-center gap-2'>
                                        <Button
                                            variant='outline'
                                            size='sm'
                                            onClick={() => router.push(`/admin-dashboard/categories/${c.id}`)}
                                        >
                                            ویرایش
                                        </Button>
                                        <Button variant='destructive' size='sm' onClick={() => handleDelete(c.id)}>
                                            حذف
                                        </Button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                }
            />

            <MobileCardTable data={rows} loading={isLoading} emptyText='دسته‌ای موجود نیست' />
        </div>
    );
}
