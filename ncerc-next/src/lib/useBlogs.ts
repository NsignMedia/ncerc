'use client';
import { useEffect, useState } from 'react';
import { fetchAllBlogs, fetchBlogBySlug, type Blog, BlogApiError } from './blogs';

const ERROR = 'We could not load this right now. Please try again later.';

/** Every published blog, for the list page. */
export function useBlogs() {
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const ctrl = new AbortController();
        fetchAllBlogs(ctrl.signal)
            .then(setBlogs)
            .catch((e: Error) => {
                if (e.name !== 'AbortError') {
                    console.error('Blogs request failed:', e);
                    setError(ERROR);
                }
            })
            .finally(() => {
                if (!ctrl.signal.aborted) setLoading(false);
            });
        return () => ctrl.abort();
    }, []);

    return { blogs, loading, error };
}