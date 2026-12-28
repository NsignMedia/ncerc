const RETRY_STATUS = new Set([429, 502, 503, 504]);
const DELAYS = [2000, 4000, 8000, 15000]; // ~30 seconds in total

const wait = (ms: number, signal?: AbortSignal) =>
    new Promise<void>((resolve, reject) => {
        const t = setTimeout(resolve, ms);
        signal?.addEventListener('abort', () => {
            clearTimeout(t);
            reject(new DOMException('Aborted', 'AbortError'));
        });
    });

/** fetch() that retries when the server is waking up (network error, 429, 502, 503, 504). */
export async function fetchRetry(url: string, init: RequestInit = {}): Promise<Response> {
    for (let attempt = 0; ; attempt++) {
        try {
            const res = await fetch(url, init);
            if (!RETRY_STATUS.has(res.status) || attempt >= DELAYS.length) return res;
        } catch (e) {
            if ((e as Error).name === 'AbortError' || attempt >= DELAYS.length) throw e;
        }
        await wait(DELAYS[attempt], init.signal ?? undefined);
    }
}