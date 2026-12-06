import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Box from '@mui/material/Box'
import Slider from '@mui/material/Slider'
import Rating from '@mui/material/Rating'
import { useFilters } from './FilterContext'
import { buildFilterParams } from '../../utils/buildFilterParams'
import useFilterOptions from '../../utils/useFiltersOptions'
// import './filtersPanel.css'

const categories = [
    'Electronics', 'Sports & Fitness', 'Fashion', 'Home & Health',
    'GenZTrends', 'Home&Kitchen', 'Beauty', 'Toys & Baby',
    'Lifestyle', 'SmartPhone', 'Others'
]

const LIST_KEYS = ['gender', 'productType', 'brand', 'size', 'color']
const RESET = {
    category: ['gender', 'productType', 'brand', 'size', 'color', 'attributes'],
    gender: ['productType', 'brand', 'size', 'color', 'attributes'],
    productType: ['brand', 'size', 'color', 'attributes'],
}

const toList = (s) => (s ? s.split(',').filter(Boolean) : [])
const toggleIn = (arr, v) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v])
const cleared = (d, keys) => {
    const next = { ...d }
    keys.forEach((k) => { next[k] = k === 'attributes' ? {} : [] })
    return next
}

const toDraft = (f = {}) => ({
    price: f.price || [0, 10000],
    category: f.category || '',
    ratings: f.ratings || 0,
    ...Object.fromEntries(LIST_KEYS.map((k) => [k, toList(f[k])])),
    attributes: Object.fromEntries(Object.entries(f.attributes || {}).map(([k, v]) => [k, toList(v)])),
})

const fromDraft = (d) => ({
    price: d.price,
    category: d.category,
    ratings: d.ratings,
    ...Object.fromEntries(LIST_KEYS.map((k) => [k, d[k].join(',')])),
    attributes: Object.fromEntries(
        Object.entries(d.attributes).filter(([, v]) => v.length).map(([k, v]) => [k, v.join(',')])
    ),
})

const EMPTY_DRAFT = toDraft()

const AccordionSection = ({ title, isOpen, onToggle, children }) => (
    <div className="accordion-section">
        <button type="button" className="accordion-header" onClick={onToggle}>
            <span>{title}</span>
            <span className={`accordion-arrow ${isOpen ? 'open' : ''}`}>▾</span>
        </button>
        {isOpen && <div className="accordion-body">{children}</div>}
    </div>
)

const CheckRow = ({ label, checked, onChange }) => (
    <label className="check-row">
        <input type="checkbox" checked={checked} onChange={onChange} />
        <span>{label}</span>
    </label>
)

const FiltersPanel = () => {
    const { filters } = useFilters()
    const navigate = useNavigate()
    const { keyword } = useParams()

    const [draft, setDraft] = useState(() => toDraft(filters))
    const [openSections, setOpenSections] = useState({})
    const { data: opt, loading } = useFilterOptions(draft.category, draft.gender, draft.productType)

    const filtersKey = JSON.stringify(filters)
    const hasChanges = buildFilterParams(fromDraft(draft)).toString() !== buildFilterParams(filters).toString()

    // Re-sync when the applied filters change elsewhere (strip, mobile sidebar, URL)
    useEffect(() => { setDraft(toDraft(filters)) }, [filtersKey])

    const isOpen = (key) => openSections[key] ?? true
    const toggleSection = (key) => setOpenSections((p) => ({ ...p, [key]: !isOpen(key) }))

    const hasGenders = opt.genders.length > 0
    const firstLoad = loading && !opt.genders.length && !opt.productTypes.length
    const showTypes = !!draft.category && !firstLoad && (!hasGenders || draft.gender.length > 0)
    const showFacets = draft.productType.length > 0
    const attrKeys = Object.keys(opt.attributes || {})

    const pickCategory = (cat) =>
        setDraft((d) => cleared({ ...d, category: d.category === cat ? '' : cat }, RESET.category))
    const toggleGender = (v) =>
        setDraft((d) => cleared({ ...d, gender: toggleIn(d.gender, v) }, RESET.gender))
    const toggleType = (v) =>
        setDraft((d) => cleared({ ...d, productType: toggleIn(d.productType, v) }, RESET.productType))
    const toggleFacet = (key, v) =>
        setDraft((d) => ({ ...d, [key]: toggleIn(d[key], v) }))
    const toggleAttribute = (key, v) =>
        setDraft((d) => {
            const next = toggleIn(d.attributes[key] || [], v)
            const attributes = { ...d.attributes }
            if (next.length) attributes[key] = next; else delete attributes[key]
            return { ...d, attributes }
        })

    // The only thing that fetches products: navigate, then Products reads the URL
    const goTo = (f) => {
        const qs = buildFilterParams(f).toString()
        navigate(`${keyword ? `/products/${keyword}` : '/products'}${qs ? `?${qs}` : ''}`)
    }
    const applyFilters = () => goTo(fromDraft(draft))
    const clearFilters = () => { setDraft(EMPTY_DRAFT); goTo(fromDraft(EMPTY_DRAFT)) }

    return (
        <div className="filters-panel">
            <h4 className="filters-panel-title">Filters</h4>

            <AccordionSection title="Categories" isOpen={isOpen('category')} onToggle={() => toggleSection('category')}>
                {categories.map((cat) => (
                    <CheckRow key={cat} label={cat} checked={draft.category === cat} onChange={() => pickCategory(cat)} />
                ))}
            </AccordionSection>

            {draft.category && firstLoad && <p className="filter-hint">Loading…</p>}

            {draft.category && hasGenders && (
                <AccordionSection title="Gender" isOpen={isOpen('gender')} onToggle={() => toggleSection('gender')}>
                    {opt.genders.map((g) => (
                        <CheckRow key={g} label={g} checked={draft.gender.includes(g)} onChange={() => toggleGender(g)} />
                    ))}
                </AccordionSection>
            )}

            {showTypes && (
                <AccordionSection title="Product type" isOpen={isOpen('productType')} onToggle={() => toggleSection('productType')}>
                    {opt.productTypes.length === 0
                        ? <p className="filter-hint">No product types yet.</p>
                        : opt.productTypes.map((t) => (
                            <CheckRow key={t} label={t} checked={draft.productType.includes(t)} onChange={() => toggleType(t)} />
                        ))}
                </AccordionSection>
            )}

            {showFacets && (
                <>
                    {loading && !opt.brands.length && <p className="filter-hint">Loading options…</p>}

                    {opt.brands.length > 0 && (
                        <AccordionSection title="Brand" isOpen={isOpen('brand')} onToggle={() => toggleSection('brand')}>
                            {opt.brands.map((b) => (
                                <CheckRow key={b} label={b} checked={draft.brand.includes(b)} onChange={() => toggleFacet('brand', b)} />
                            ))}
                        </AccordionSection>
                    )}

                    {opt.sizes.length > 0 && (
                        <AccordionSection title="Size" isOpen={isOpen('size')} onToggle={() => toggleSection('size')}>
                            <div className="chip-list">
                                {opt.sizes.map((s) => (
                                    <button type="button" key={s}
                                        className={`chip${draft.size.includes(s) ? ' on' : ''}`}
                                        onClick={() => toggleFacet('size', s)}>{s}</button>
                                ))}
                            </div>
                        </AccordionSection>
                    )}

                    {opt.colors.length > 0 && (
                        <AccordionSection title="Color" isOpen={isOpen('color')} onToggle={() => toggleSection('color')}>
                            {opt.colors.map((c) => (
                                <CheckRow key={c} label={c} checked={draft.color.includes(c)} onChange={() => toggleFacet('color', c)} />
                            ))}
                        </AccordionSection>
                    )}

                    {attrKeys.map((key) => (
                        <AccordionSection key={key} title={key} isOpen={isOpen(`attr:${key}`)} onToggle={() => toggleSection(`attr:${key}`)}>
                            {opt.attributes[key].map((v) => (
                                <CheckRow key={v} label={v}
                                    checked={(draft.attributes[key] || []).includes(v)}
                                    onChange={() => toggleAttribute(key, v)} />
                            ))}
                        </AccordionSection>
                    ))}
                </>
            )}

            <AccordionSection title="Price" isOpen={isOpen('price')} onToggle={() => toggleSection('price')}>
                <div className="box-text"><span>MIN:₹{draft.price[0]}</span> <span>MAX:₹{draft.price[1]}</span></div>
                <Box sx={{ width: '100%', margin: 'auto' }}>
                    <Slider value={draft.price} onChange={(e, v) => setDraft((d) => ({ ...d, price: v }))}
                        valueLabelDisplay="auto" min={0} max={10000} />
                </Box>
            </AccordionSection>

            <AccordionSection title="Ratings" isOpen={isOpen('ratings')} onToggle={() => toggleSection('ratings')}>
                <Rating name="simple-controlled" value={draft.ratings}
                    onChange={(e, v) => setDraft((d) => ({ ...d, ratings: v || 0 }))} />
            </AccordionSection>

            <div className="filters-actions">
                <button type="button" className="filters-clear" onClick={clearFilters}>Clear all</button>
                <button type="button" className="filters-apply" onClick={applyFilters} disabled={!hasChanges}>Apply filters</button>
            </div>
        </div>
    )
}

export default React.memo(FiltersPanel)