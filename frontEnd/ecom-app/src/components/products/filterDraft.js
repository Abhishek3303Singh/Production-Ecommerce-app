export const LIST_KEYS = ['gender', 'productType', 'brand', 'size', 'color']
export const DEFAULT_PRICE = [0, 50000]
export const RESET = {
    category: ['gender', 'productType', 'brand', 'size', 'color', 'attributes'],
    gender: ['productType', 'brand', 'size', 'color', 'attributes'],
    productType: ['brand', 'size', 'color', 'attributes'],
}

export const toList = (s)=> s ? String(s).split(',').filter(Boolean):[]
export const toggleIn = (arr, v) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v])
export const cleared = (d, keys)=>{
    const next = {...d}
    keys.forEach((key)=> next[key] = key === 'attributes' ? {} : [])
    return next
}

// Filters (comma strings, as in the URL) -> draft (arrays, easy for checkboxes)
export const toDraft = (f={})=>({
    price:f.price || DEFAULT_PRICE,
    category:f.category || '',
    ratings:f.ratings || 0,
    ...Object.fromEntries(LIST_KEYS.map((k)=>[k, toList(f[k])])),
    attributes:Object.fromEntries(Object.entries(f.attributes || {}).map(([k,v])=>[k, toList(v)]))

})

// Draft -> filters (the shape buildFilterParams expects)
export const fromDraft = (d) => ({
    price: d.price,
    category: d.category,
    ratings: d.ratings,
    ...Object.fromEntries(LIST_KEYS.map((k) => [k, d[k].join(',')])),
    attributes: Object.fromEntries(
        Object.entries(d.attributes).filter(([, v]) => v.length).map(([k, v]) => [k, v.join(',')])
    ),
})

export const EMPTY_DRAFT = toDraft()