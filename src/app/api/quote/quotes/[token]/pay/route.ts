import { forwardQuoteRequest } from '@/lib/quote-service-proxy';

export const POST = (request: Request, context: { params: Promise<{ token: string }> }) =>
    context.params.then(({ token }) =>
        forwardQuoteRequest(`/api/quotes/${encodeURIComponent(token)}/pay`, request),
    );
