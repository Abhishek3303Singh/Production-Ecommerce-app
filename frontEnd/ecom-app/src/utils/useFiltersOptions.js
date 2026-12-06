import { useEffect, useState } from 'react';

const apiUrl = process.env.REACT_APP_API_BASE_URL;
const EMPTY = { genders: [], productTypes: [], brands: [], sizes: [], colors: [], attributes: {} };
const cache = new Map();

export default function useFilterOptions(category, gender = [], productType = []) {
    const g = gender.join(',');
    const t = productType.join(',');
    const [state, setState] = useState({ data: EMPTY, cat: '', loading: false });

    useEffect(() => {
        if (!category || category === 'All') { setState({ data: EMPTY, cat: '', loading: false }); return; }

        const key = `${category}|${g}|${t}`;
        if (cache.has(key)) { setState({ data: cache.get(key), cat: category, loading: false }); return; }

        let off = false;
        setState((s) => ({ data: s.cat === category ? s.data : EMPTY, cat: category, loading: true }));

        const qs = new URLSearchParams({ category });
        if (g) qs.set('gender', g);
        if (t) qs.set('productType', t);

        fetch(`${apiUrl}/api/v1/products/filters?${qs}`, { credentials: 'include' })
            .then((r) => r.json())
            .then((j) => {
                const data = { ...EMPTY, ...(j.data || {}) };
                cache.set(key, data);
                if (!off) setState({ data, cat: category, loading: false });
            })
            .catch(() => { if (!off) setState({ data: EMPTY, cat: category, loading: false }); });

        return () => { off = true; };
    }, [category, g, t]);

    return { data: state.data, loading: state.loading };
}