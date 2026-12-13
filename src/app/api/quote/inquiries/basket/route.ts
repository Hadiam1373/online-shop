import { forwardQuoteRequest } from '@/lib/quote-service-proxy';

export const POST = (request: Request) => forwardQuoteRequest('/api/inquiries/basket', request);
