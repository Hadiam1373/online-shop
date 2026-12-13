const quoteApiBaseUrl = (process.env.QUOTE_API_URL ?? 'http://localhost:4000').replace(/\/+$/, '');

export const forwardQuoteRequest = async (path: string, request: Request) => {
    try {
        const upstream = await fetch(`${quoteApiBaseUrl}${path}`, {
            method: request.method,
            headers: request.method === 'GET' ? undefined : { 'content-type': 'application/json' },
            body: request.method === 'GET' ? undefined : await request.text(),
            cache: 'no-store',
            signal: AbortSignal.timeout(15_000),
        });
        const body = await upstream.text();
        return new Response(body, {
            status: upstream.status,
            headers: {
                'content-type': upstream.headers.get('content-type') ?? 'application/json',
                'cache-control': 'no-store',
            },
        });
    } catch (error) {
        console.error('Quote service request failed', {
            name: error instanceof Error ? error.name : 'UnknownError',
        });
        return Response.json({ message: 'سرویس استعلام قیمت در دسترس نیست. کمی بعد دوباره تلاش کنید.' }, { status: 503 });
    }
};
