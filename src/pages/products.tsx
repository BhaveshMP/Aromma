import ProductCarousel from '../components/ProductCarousel';
import ProductSection from '../components/ProductSection';
import { getTopProducts, getBestSellers, getDailyUse, getPremium } from '../data/productsData';

const Products = () => {
    const topProducts = getTopProducts();
    const bestSellers = getBestSellers();
    const dailyUse = getDailyUse();
    const premium = getPremium();

    return (
        <div className="pt-24">
            {/* Page Header */}
            <section className="section-padding pb-8 bg-gradient-warm">
                <div className="container-narrow mx-auto text-center">
                    <span className="label-tag mb-4 inline-block">Our Collection</span>
                    <h1 className="font-serif text-4xl md:text-5xl text-charcoal-700 mb-6">
                        Pure & Hand-Selected Spices
                    </h1>
                    <p className="font-sans text-lg text-charcoal-500 max-w-2xl mx-auto">
                        Each spice is chosen for its exceptional quality, aroma, and flavor.
                        Sourced from the finest growing regions of India.
                    </p>
                    <div className="divider"></div>
                </div>
            </section>

            {/* Featured Carousel */}
            <section className="section-padding pt-8 bg-cream-50">
                <div className="container-wide mx-auto">
                    <ProductCarousel
                        products={topProducts}
                        title="Featured Spices"
                        subtitle="Our most loved spices, trusted by home cooks and chefs alike"
                    />
                </div>
            </section>

            {/* Best Sellers Section */}
            <ProductSection
                title="Best Sellers"
                subtitle="Time-tested favorites that bring authentic flavor to every dish"
                products={bestSellers}
                columns={4}
                variant="light"
            />

            {/* Daily Use Section */}
            <section className="section-padding bg-white">
                <div className="container-wide mx-auto">
                    <div className="text-center mb-12">
                        <span className="label-tag mb-4 inline-block">Everyday Essentials</span>
                        <h2 className="font-serif text-3xl md:text-4xl text-charcoal-700 mb-4">
                            Daily Use Spices
                        </h2>
                        <p className="font-sans text-charcoal-500 max-w-2xl mx-auto">
                            The staples you reach for every day, crafted for everyday excellence
                        </p>
                        <div className="divider"></div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {dailyUse.map((product) => (
                            <div
                                key={product.id}
                                className="spice-card group text-center hover:scale-105 transition-transform duration-300"
                            >
                                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                                    {product.icon}
                                </div>
                                <h3 className="font-serif text-sm font-medium text-charcoal-700 mb-1">
                                    {product.name}
                                </h3>
                                <p className="font-sans text-xs text-charcoal-400 leading-snug hidden lg:block">
                                    {product.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Premium Section */}
            <ProductSection
                title="Premium Collection"
                subtitle="Rare and exquisite spices for the discerning palate"
                products={premium}
                columns={4}
                variant="light"
            />

            {/* Quality Promise */}
            <section className="section-padding bg-charcoal-700 text-cream-50">
                <div className="container-narrow mx-auto text-center">
                    <h2 className="font-serif text-cream-50 mb-6">
                        Our Promise to You
                    </h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="p-6">
                            <div className="text-4xl mb-4">🌿</div>
                            <h3 className="font-serif text-lg text-saffron-300 mb-2">100% Natural</h3>
                            <p className="font-sans text-cream-400 text-sm">
                                No artificial colors, preservatives, or additives
                            </p>
                        </div>
                        <div className="p-6">
                            <div className="text-4xl mb-4">🪨</div>
                            <h3 className="font-serif text-lg text-saffron-300 mb-2">Stone Ground</h3>
                            <p className="font-sans text-cream-400 text-sm">
                                Traditional methods preserve natural oils and flavor
                            </p>
                        </div>
                        <div className="p-6">
                            <div className="text-4xl mb-4">✨</div>
                            <h3 className="font-serif text-lg text-saffron-300 mb-2">Farm Fresh</h3>
                            <p className="font-sans text-cream-400 text-sm">
                                Direct sourcing from trusted farming families
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Products;
