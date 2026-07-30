import { formatCurrency, formatPrice } from "@/lib/utils";

const ProductPrice = ({ price, sale_price }) => {
    sale_price = 638;
    if (sale_price) {
        return (
            <p className="ps-product__price sale">
                <span className="price__currency">₹</span>
                {formatPrice(sale_price)}
                <del className="ml-2">
                    <span className="price__currency">₹</span>
                    {formatPrice(price)}
                </del>
            </p>
        );
    }

    return (
        <p className="ps-product__price">
            <span className="price__currency">₹</span>
            {formatPrice(price)}
        </p>
    );
};

export default ProductPrice;