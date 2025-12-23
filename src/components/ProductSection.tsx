import type { Product } from '../data/productsData';
import ProductCard from './ProductCard';

interface ProductSectionProps {
    title: string;
    subtitle?: string;
    products: Product[];
    columns?: 2 | 3 | 4 | 6;
    variant?: 'light' | 'dark';
}

const ProductSection = ({
    title,
    subtitle,
    products,
    columns = 4,
    variant = 'light',
}: ProductSectionProps) => {
    const columnClasses = {
        2: 'grid-cols-1 sm:grid-cols-2',
        3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
        4: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
        6: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6',
    };

    const bgClasses = {
        light: 'bg-cream-50',
        dark: 'bg-charcoal-700',
    };

    const textClasses = {
        light: {
            title: 'text-charcoal-700',
            subtitle: 'text-charcoal-500',
        },
        dark: {
            title: 'text-cream-50',
            subtitle: 'text-cream-300',
        },
    };

    return (
        <section className={`section-padding ${bgClasses[variant]}`}>
            <div className="container-wide mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className={`font-serif text-3xl md:text-4xl mb-4 ${textClasses[variant].title}`}>
                        {title}
                    </h2>
                    {subtitle && (
                        <p className={`font-sans max-w-2xl mx-auto ${textClasses[variant].subtitle}`}>
                            {subtitle}
                        </p>
                    )}
                    <div className="divider"></div>
                </div>

                {/* Products Grid */}
                <div className={`grid ${columnClasses[columns]} gap-4 md:gap-6`}>
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductSection;
