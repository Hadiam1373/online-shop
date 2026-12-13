export const getCurrentProductPrice = (product: { price: number; discountPrice?: number | null }) =>
    product.discountPrice && product.discountPrice > 0 && product.discountPrice < product.price
        ? product.discountPrice
        : product.price;

export const formatToman = (amount: number) => `${new Intl.NumberFormat('fa-IR').format(amount)} تومان`;
