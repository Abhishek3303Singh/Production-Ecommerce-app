// const clean = (v)=>
// [...new Set(String(v || '').split(',').map((s)=>s.trim()).filter(Boolean))].sort().join(',')

// export const buildFilterParams = (f, page = 1) => {
//     const params = new URLSearchParams();
//     if (f.price[0] > 0) params.append('price[gte]', f.price[0]);
//     if (f.price[1] < 50000) params.append('price[lte]', f.price[1]);
//     if (f.ratings > 0) params.append('ratings[gte]', f.ratings);
//     if (f.category && f.category !== 'All') params.append('category', f.category);
//     ['gender', 'productType', 'brands', 'size', 'color'].forEach((key)=>{
//         const value = clean(f[key])
//         if(value){
//             params.append(key, value)
//         }
//     });
    
//     // if (f.productType) params.append('productType', f.productType);
//     // if (f.brand) params.append('brand', f.brand);
//     Object.entries(f.attributes || {})
//     .sort(([a], [b]) => a.localeCompare(b))
//     .forEach(([key, value]) => {
//         const v = clean(value)

//         if (v) params.append(`attributes.${key}`, v);
//     });
//     if (page > 1) params.append('page', page);
//     return params;
// };

// "Men, Men,Women" -> "Men,Women": trimmed, de-duplicated and sorted,
// so the same selection always produces the same URL (and the same cache key)
const clean = (v) =>
    [...new Set(String(v || '').split(',').map((s) => s.trim()).filter(Boolean))].sort().join(',');

export const buildFilterParams = (f, page = 1) => {
    const params = new URLSearchParams();

    if (f.price?.[0] > 0) params.append('price[gte]', f.price[0]);
    if (f.price?.[1] < 50000) params.append('price[lte]', f.price[1]);
    if (f.ratings > 0) params.append('ratings[gte]', f.ratings);

    // Everything below only means something inside a category,
    // so clearing the category must also drop these from the URL
    if (f.category && f.category !== 'All') {
        params.append('category', f.category);

        ['gender', 'productType', 'brand', 'size', 'color'].forEach((key) => {
            const value = clean(f[key]);
            if (value) params.append(key, value);
        });

        Object.entries(f.attributes || {})
            .sort(([a], [b]) => a.localeCompare(b))
            .forEach(([key, value]) => {
                const v = clean(value);
                if (v) params.append(`attributes.${key}`, v);
            });
    }

    if (page > 1) params.append('page', page);
    return params;
};