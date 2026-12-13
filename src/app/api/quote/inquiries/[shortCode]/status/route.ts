import { forwardQuoteRequest } from '@/lib/quote-service-proxy';

export const GET = async (request: Request, context: { params: Promise<{ shortCode: string }> }) => {
    const { shortCode } = await context.params;
    return forwardQuoteRequest(`/api/inquiries/${encodeURIComponent(shortCode)}/status`, request);
};
