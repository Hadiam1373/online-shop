import { Suspense } from 'react';
import Header from '@/components/ui/shared/header/header';
import { BasketInquiryStatus } from '@/components/quote/basket-inquiry-status';
import { Spinner } from '@/components/ui/spinner';

export default function BasketInquiryStatusPage() {
    return (
        <>
            <Header />
            <Suspense fallback={<div className='flex min-h-[70vh] items-center justify-center'><Spinner /></div>}>
                <BasketInquiryStatus />
            </Suspense>
        </>
    );
}
