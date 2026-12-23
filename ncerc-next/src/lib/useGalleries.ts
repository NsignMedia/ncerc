'use client';
import { useEffect, useState } from 'react';
import { fetchAllGalleries, type Gallery } from './gallery';

export function useGalleries() {
    const [galleries, setGalleries] = useState<Gallery[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const ctrl = new AbortController();
        fetchAllGalleries(ctrl.signal)
            .then(setGalleries)
            .catch((e: Error) => {
                if (e.name !== 'AbortError') {
                    console.error('Gallery request failed:', e);
                    setError('We could not load the gallery right now. Please try again later.');
                }
            })
            .finally(() => {
                if (!ctrl.signal.aborted) setLoading(false);
            });
        return () => ctrl.abort();
    }, []);

    return { galleries, loading, error };
}