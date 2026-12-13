export type InquiryStatus = 'PENDING' | 'QUOTED' | 'PAID' | 'EXPIRED' | 'CANCELLED';

export type InquiryItem = {
    productTitle: string;
    productUrl: string;
    productImage?: string;
    qty: number;
};

export type CreatedInquiry = {
    productTitle: string;
    shortCode: string;
    status: InquiryStatus;
    statusUrl: string;
};

export type BasketInquiryResult = {
    inquiries: CreatedInquiry[];
    failures: { productTitle: string }[];
};

export type InquiryStatusResponse = {
    status: InquiryStatus;
    payUrl?: string;
};

export type QuoteDetails = {
    productTitle: string;
    productUrl: string;
    productImage: string | null;
    qty: number;
    price: number;
    expiresAt: string;
};

export class QuoteServiceError extends Error {
    constructor(
        message: string,
        readonly status: number,
    ) {
        super(message);
        this.name = 'QuoteServiceError';
    }
}

const request = async <T>(path: string, init?: RequestInit): Promise<T> => {
    const response = await fetch(path, {
        ...init,
        headers: {
            ...(init?.body ? { 'content-type': 'application/json' } : {}),
            ...init?.headers,
        },
        cache: 'no-store',
    });

    let payload: unknown;
    try {
        payload = await response.json();
    } catch {
        throw new QuoteServiceError('پاسخ سرویس استعلام معتبر نیست.', response.status);
    }

    if (!response.ok) {
        const message =
            typeof payload === 'object' && payload !== null && 'message' in payload && typeof payload.message === 'string'
                ? payload.message
                : 'درخواست انجام نشد. دوباره تلاش کنید.';
        throw new QuoteServiceError(message, response.status);
    }
    return payload as T;
};

export const createBasketInquiries = (input: {
    customerName: string;
    customerPhone: string;
    items: InquiryItem[];
}) =>
    request<BasketInquiryResult>('/api/quote/inquiries/basket', {
        method: 'POST',
        body: JSON.stringify(input),
    });

export const getInquiryStatus = (shortCode: string) =>
    request<InquiryStatusResponse>(`/api/quote/inquiries/${encodeURIComponent(shortCode)}/status`);

export const getQuoteDetails = (token: string) =>
    request<QuoteDetails>(`/api/quote/quotes/${encodeURIComponent(token)}`);

export const startQuotePayment = (token: string) =>
    request<{ redirectUrl: string }>(`/api/quote/quotes/${encodeURIComponent(token)}/pay`, { method: 'POST' });

export const formatToman = (amount: number) => `${new Intl.NumberFormat('fa-IR').format(amount)} تومان`;
