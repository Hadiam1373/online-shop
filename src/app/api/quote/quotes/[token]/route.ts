import { forwardQuoteRequest } from '@/lib/quote-service-proxy';

export const GET = async (request: Request, context: { params: Promise<{ token: string }> }) => {
    const { token } = await context.params;
    return forwardQuoteRequest(`/api/quotes/${encodeURIComponent(token)}`, request);
};
