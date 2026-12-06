import { useEffect, useState, useCallback, useRef, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { getAllProducts, STATUSES } from '../../store/productSlice'
import './products.css'

import FiltersPanel from './FiltersPanel'
import MetaData from '../routes/MetaData'
import ProductGrid from './ProductGrid'
import PaginationBar from './PaginationBar'
import CategoryStrip from './CategoryStrip'
import MultiBannerCarousel from '../../BannerCarousel/MultiBannerCarousel'
import { useFilters } from './FilterContext'
import { buildFilterParams } from '../../utils/buildFilterParams'

const sameFilters = (a, b) => JSON.stringify(a) === JSON.stringify(b)

const Products = () => {
    const [currPage, setCurrPage] = useState(1)
    const [hydrated, setHydrated] = useState(false)
    const { filters, setFilters } = useFilters()

    const { keyword } = useParams()
    const location = useLocation()
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { products, status, productsCount, itemPerPage } = useSelector((state) => state.product)

    // A stable key, so object references never retrigger the fetch effect
    const filtersKey = JSON.stringify(filters)

    // 1. URL -> state. The URL is the source of truth.
    useEffect(() => {
        const params = new URLSearchParams(location.search)

        const attributes = {}
        for (const [key, value] of params.entries()) {
            if (key.startsWith('attributes.')) attributes[key.slice('attributes.'.length)] = value
        }

        const parsed = {
            price: [Number(params.get('price[gte]')) || 0, Number(params.get('price[lte]')) || 10000],
            category: params.get('category') || '',
            ratings: Number(params.get('ratings[gte]')) || 0,
            gender: params.get('gender') || '',
            productType: params.get('productType') || '',
            brand: params.get('brand') || '',
            size: params.get('size') || '',
            color: params.get('color') || '',
            attributes,
        }

        setFilters((prev) => (sameFilters(prev, parsed) ? prev : parsed))
        setCurrPage(Number(params.get('page')) || 1)    // keeps page 2 on reload instead of resetting to 1
        setHydrated(true)
    }, [location.search, setFilters])

    // 2. State -> URL (replace, so the back button isn't flooded)
    const updateURL = useCallback((f, page) => {
        const qs = buildFilterParams(f, page).toString()
        navigate(`${keyword ? `/products/${keyword}` : '/products'}${qs ? `?${qs}` : ''}`, { replace: true })
    }, [navigate, keyword])

    // 3. Fetch products. Never before the URL has been read.
    useEffect(() => {
        if (!hydrated) return
        dispatch(getAllProducts(
            keyword || '', currPage, filters.price, filters.category, filters.ratings,
            filters.productType, filters.brand, filters.attributes,
            { gender: filters.gender, size: filters.size, color: filters.color }
        ))
        updateURL(filters, currPage)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dispatch, keyword, currPage, filtersKey, hydrated])

    // The strip: changing the category clears everything that depended on it
    const handleFilterChange = useCallback((data) => {
        setCurrPage(1)
        setFilters((prev) => (sameFilters(prev, data) ? prev : data))
    }, [setFilters])

    // Vertical mouse wheel scrolls the strip sideways
    const categoryRef = useRef(null)
    useEffect(() => {
        const el = categoryRef.current
        if (!el) return
        const onWheel = (e) => {
            if (e.deltaY === 0) return
            e.preventDefault()
            el.scrollLeft += e.deltaY
        }
        el.addEventListener('wheel', onWheel, { passive: false })
        return () => el.removeEventListener('wheel', onWheel)
    }, [])

    const visibleProducts = useMemo(() => products, [products])
    const isLoading = status === STATUSES.LOADING

    if (status === STATUSES.ERROR) {
        return (
            <h2 style={{ color: 'red', width: '40%', margin: 'auto' }}>
                Oops! something went wrong. <span style={{ fontSize: '40px' }}>&#128580;</span>
            </h2>
        )
    }

    return (
        <>
            <MetaData title="PRODUCTS-FunHub" />

            <div ref={categoryRef} className="category-container">
                <CategoryStrip
                    activeCategory={filters.category}
                    onCategorySelect={(category) =>
                        handleFilterChange({
                            ...filters,
                            category,
                            gender: '',
                            productType: '',
                            brand: '',
                            size: '',
                            color: '',
                            attributes: {},
                        })
                    }
                />
            </div>

            <MultiBannerCarousel position="hero2" autoPlay={true} interval={4000} bannerLimit={8} />

            <h2 className="ProductHeading">Products</h2>

            <div className="product-main-container">
                {isLoading && !products?.length ? (
                    <div className="grid-skeleton">
                        {Array.from({ length: 8 }).map((_, i) => <div key={i} className="product-skeleton" />)}
                    </div>
                ) : status === STATUSES.SUCCESS && products?.length === 0 ? (
                    <div className="prod-not-found-cont">
                        <h1>Sorry! Product Not Found</h1>
                        <p>We could not find any products for the selected filters</p>
                    </div>
                ) : (
                    <div className={isLoading ? 'grid-updating' : 'product-container-grid'}>
                        <ProductGrid products={visibleProducts} />
                    </div>
                )}

                <div className="filter-container">
                    <FiltersPanel />
                </div>
            </div>

            {itemPerPage < productsCount && (
                <div className="pagination-container">
                    <PaginationBar
                        currPage={currPage}
                        setCurrPage={setCurrPage}
                        productsCount={productsCount}
                        itemPerPage={itemPerPage}
                    />
                </div>
            )}
        </>
    )
}

export default Products