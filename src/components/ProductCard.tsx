import type { Product } from '../data/productsData';


interface ProductCardProps {
    product: Product;
    size?: 'small' | 'medium' | 'large';
}

const ProductCard = ({ product, size = 'medium' }: ProductCardProps) => {
    const sizeClasses = {
        small: 'p-4',
        medium: 'p-6',
        large: 'p-8',
    };

    const iconSizes = {
        small: 'text-3xl',
        medium: 'text-4xl',
        large: 'text-5xl',
    };

    const titleSizes = {
        small: 'text-sm',
        medium: 'text-base md:text-lg',
        large: 'text-lg md:text-xl',
    };

    return (
        <div
            className={`spice-card group text-center hover:scale-105 transition-transform duration-300 ${sizeClasses[size]}`}
        >
            {/* Placeholder for future image */}
            <div className="relative mb-4">
                {product.image ? (
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-32 object-cover rounded-xl"
                    />
                ) : (
                    <div className={`${iconSizes[size]} group-hover:scale-110 transition-transform duration-300`}>
                        {product.icon}
                    </div>
                )}
            </div>

            <h3 className={`font-serif ${titleSizes[size]} font-medium text-charcoal-700 mb-2`}>
                {product.name}
            </h3>

            <p className="font-sans text-xs text-charcoal-400 leading-snug hidden md:block">
                {product.description}
            </p>

            <span className="inline-block mt-3 px-2 py-1 text-[10px] font-sans font-medium uppercase tracking-wider bg-saffron-100 text-cinnamon-600 rounded-full">
                Pure & Hand-selected
            </span>
        </div>
    );
};

export default ProductCard;
