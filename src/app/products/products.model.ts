import { useGetAdminProducts } from '@/lib/api/admin/admin.query.products';
import { TProductsSort } from '@/lib/api/admin/admin.products.dto';
import { useAddToCart } from '@/lib/api/cart/cart.query';
import { useGetCategories } from '@/lib/api/categories/categories.query';
import { useGetProduct } from '@/lib/api/products/products.query';
import { useAddToWishlist } from '@/lib/api/wishlist';
import { useQueryClient } from '@tanstack/react-query';
import { useParams, usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';

export const useProducts = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();
    const searchParamsString = searchParams.toString();
    const initialSearch = searchParams.get('search') ?? '';
    const initialCategoryId = searchParams.get('categoryId') ?? '';
    const initialMinPrice = searchParams.get('minPrice') ?? '';
    const initialMaxPrice = searchParams.get('maxPrice') ?? '';
    const initialSort = searchParams.get('sort');
    const validSorts: TProductsSort[] = [
        'createdAt_desc',
        'createdAt_asc',
        'price_desc',
        'price_asc',
        'discount_desc',
        'discount_asc',
    ];
    const resolvedInitialSort = validSorts.includes(initialSort as TProductsSort)
        ? (initialSort as TProductsSort)
        : 'createdAt_desc';

    const [page, setPage] = useState(1);
    const [search, setSearch] = useState(initialSearch);
    const [searchInput, setSearchInput] = useState(initialSearch);
    const [categoryId, setCategoryId] = useState(initialCategoryId);
    const [minPrice, setMinPrice] = useState(initialMinPrice);
    const [maxPrice, setMaxPrice] = useState(initialMaxPrice);
    const [sort, setSort] = useState<TProductsSort>(resolvedInitialSort);
    const skipNextUrlWrite = useRef(false);

    useEffect(() => {
        skipNextUrlWrite.current = true;
        const urlSearch = searchParams.get('search') ?? '';
        const urlCategoryId = searchParams.get('categoryId') ?? '';
        const urlMinPrice = searchParams.get('minPrice') ?? '';
        const urlMaxPrice = searchParams.get('maxPrice') ?? '';
        const urlSort = searchParams.get('sort');

        setSearch(urlSearch);
        setSearchInput(urlSearch);
        setCategoryId(urlCategoryId);
        setMinPrice(urlMinPrice);
        setMaxPrice(urlMaxPrice);
        setSort(validSorts.includes(urlSort as TProductsSort) ? (urlSort as TProductsSort) : 'createdAt_desc');
        setPage(1);
    }, [searchParamsString]);

    const params = useParams() as { id?: string };
    const id = params?.id || '';
    const { data: product, isLoading } = useGetProduct(id);
    const { data: categories } = useGetCategories();

    useEffect(() => {
        const timeout = setTimeout(() => setSearch(searchInput.trim()), 400);
        return () => clearTimeout(timeout);
    }, [searchInput]);

    useEffect(() => {
        setPage(1);
    }, [search, categoryId, minPrice, maxPrice, sort]);

    useEffect(() => {
        if (skipNextUrlWrite.current) {
            skipNextUrlWrite.current = false;
            return;
        }

        const nextParams = new URLSearchParams(searchParamsString);
        const setOrDelete = (key: string, value: string) => {
            if (value) nextParams.set(key, value);
            else nextParams.delete(key);
        };

        setOrDelete('search', search);
        setOrDelete('categoryId', categoryId);
        setOrDelete('minPrice', minPrice);
        setOrDelete('maxPrice', maxPrice);
        if (sort === 'createdAt_desc') nextParams.delete('sort');
        else nextParams.set('sort', sort);

        const nextUrl = nextParams.toString();
        if (nextUrl !== searchParamsString) {
            router.replace(nextUrl ? `${pathname}?${nextUrl}` : pathname, { scroll: false });
        }
    }, [search, categoryId, minPrice, maxPrice, sort, pathname, router, searchParamsString]);

    const parsedMinPrice = minPrice ? Number(minPrice) : undefined;
    const parsedMaxPrice = maxPrice ? Number(maxPrice) : undefined;
    const hasInvalidPriceRange =
        (parsedMinPrice !== undefined && (!Number.isFinite(parsedMinPrice) || parsedMinPrice < 0)) ||
        (parsedMaxPrice !== undefined && (!Number.isFinite(parsedMaxPrice) || parsedMaxPrice < 0)) ||
        (parsedMinPrice !== undefined &&
            parsedMaxPrice !== undefined &&
            parsedMinPrice > parsedMaxPrice);
    const rangeError = hasInvalidPriceRange
        ? 'بازه قیمت معتبر نیست؛ قیمت شروع نباید از قیمت پایان بیشتر باشد.'
        : undefined;

    const filters = useMemo(
        () => ({
            search: search || undefined,
            categoryId: categoryId || undefined,
            minPrice: hasInvalidPriceRange ? undefined : parsedMinPrice,
            maxPrice: hasInvalidPriceRange ? undefined : parsedMaxPrice,
            sort,
        }),
        [search, categoryId, parsedMinPrice, parsedMaxPrice, sort, hasInvalidPriceRange],
    );

    const hasActiveFilters = Boolean(search || categoryId || minPrice || maxPrice);

    const clearFilters = () => {
        setSearchInput('');
        setSearch('');
        setCategoryId('');
        setMinPrice('');
        setMaxPrice('');
        setSort('createdAt_desc');
    };

    const { data: products, isLoading: isProductsLoading } = useGetAdminProducts(page, 12, filters);
    const queryClient = useQueryClient();
    const { mutateAsync: addToWishlist } = useAddToWishlist();
    const { mutateAsync: addToCart } = useAddToCart();

    const addToCartHandler = async (data: { productId: string; quantity: number }) => {
        try {
            await addToCart(data);
            await queryClient.invalidateQueries({ queryKey: ['cart'] });
            toast.success('محصول با موفقیت به سبد خرید شما اضافه شد .');
        } catch (err) {
            console.log(err);
        }
    };
    const addProductToWhishloist = async () => {
        try {
            await addToWishlist({ productId: id });
            await queryClient.invalidateQueries({ queryKey: ['wishlist'] });
            toast.success('محصول با موفقیت به لیست مورد علاقه شما اضافه شد .');
        } catch (err) {
            console.log(err);
        }
    };
    return {
        products,
        isProductsLoading,
        page,
        setPage,
        product,
        isLoading,
        addProductToWhishloist,
        addToCartHandler,
        categories,
        searchInput,
        setSearchInput,
        categoryId,
        setCategoryId,
        minPrice,
        setMinPrice,
        maxPrice,
        setMaxPrice,
        sort,
        setSort,
        hasActiveFilters,
        clearFilters,
        rangeError,
    };
};
