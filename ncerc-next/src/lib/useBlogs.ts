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
                if (e.name !== 'AbortError') setError(ERROR);
            })
            .finally(() => {
                if (!ctrl.signal.aborted) setLoading(false);
            });
        return () => ctrl.abort();
    }, []);

    return { blogs, loading, error };
}

/** One blog by slug, for client components. */
export function useBlog(slug: string) {
    const [blog, setBlog] = useState<Blog | null>(null);
    const [loading, setLoading] = useState(true);
    const [notFound, setNotFound] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const ctrl = new AbortController();
        setLoading(true);
        setNotFound(false);
        setError('');
        fetchBlogBySlug(slug, ctrl.signal)
            .then(setBlog)
            .catch((e: Error) => {
                if (e.name === 'AbortError') return;
                if (e instanceof BlogApiError && e.status === 404) setNotFound(true);
                else setError(ERROR);
            })
            .finally(() => {
                if (!ctrl.signal.aborted) setLoading(false);
            });
        return () => ctrl.abort();
    }, [slug]);

    return { blog, loading, notFound, error };
}