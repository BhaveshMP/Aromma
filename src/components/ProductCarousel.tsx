import { useState, useEffect } from 'react';
import type { Product } from '../data/productsData';
import ProductCard from './ProductCard';

interface ProductCarouselProps {
    products: Product[];
    title?: string;
    subtitle?: string;
}

const ProductCarousel = ({ products, title, subtitle }: ProductCarouselProps) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    // Number of items to show based on screen size (handled via CSS)
    const itemsPerView = 3; // Default for larger screens

    useEffect(() => {
        if (!isAutoPlaying) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % Math.ceil(products.length / itemsPerView));
        }, 4000);

        return () => clearInterval(interval);
    }, [isAutoPlaying, products.length]);

    const goToSlide = (index: number) => {
        setCurrentIndex(index);
        setIsAutoPlaying(false);
        // Resume autoplay after 8 seconds
        setTimeout(() => setIsAutoPlaying(true), 8000);
    };

    const goToPrev = () => {
        const totalSlides = Math.ceil(products.length / itemsPerView);
        setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(true), 8000);
    };

    const goToNext = () => {
        const totalSlides = Math.ceil(products.length / itemsPerView);
        setCurrentIndex((prev) => (prev + 1) % totalSlides);
        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(true), 8000);
    };

    const totalSlides = Math.ceil(products.length / itemsPerView);

    return (
        <div className="relative">
            {/* Header */}
            {(title || subtitle) && (
                <div className="text-center mb-10">
                    {title && (
                        <h2 className="font-serif text-3xl md:text-4xl text-charcoal-700 mb-3">
                            {title}
                        </h2>
                    )}
                    {subtitle && (
                        <p className="font-sans text-charcoal-500 max-w-xl mx-auto">
                            {subtitle}
                        </p>
                    )}
                    <div className="divider"></div>
                </div>
            )}

            {/* Carousel Container */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-cream-100 to-saffron-50/30 p-6 md:p-10">
                {/* Navigation Arrows */}
                <button
                    onClick={goToPrev}
                    className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/90 rounded-full shadow-soft flex items-center justify-center text-cinnamon-500 hover:bg-white hover:shadow-warm transition-all"
                    aria-label="Previous"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                    </svg>
                </button>

                <button
                    onClick={goToNext}
                    className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/90 rounded-full shadow-soft flex items-center justify-center text-cinnamon-500 hover:bg-white hover:shadow-warm transition-all"
                    aria-label="Next"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                </button>

                {/* Slides */}
                <div
                    className="flex transition-transform duration-500 ease-out"
                    style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                    {/* Group products into slides */}
                    {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                        <div
                            key={slideIndex}
                            className="flex-shrink-0 w-full grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 px-2"
                        >
                            {products
                                .slice(slideIndex * itemsPerView, (slideIndex + 1) * itemsPerView)
                                .map((product) => (
                                    <ProductCard key={product.id} product={product} size="large" />
                                ))}
                        </div>
                    ))}
                </div>

                {/* Dots Navigation */}
                <div className="flex justify-center gap-2 mt-6">
                    {Array.from({ length: totalSlides }).map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === currentIndex
                                ? 'bg-cinnamon-500 w-6'
                                : 'bg-charcoal-300 hover:bg-charcoal-400'
                                }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProductCarousel;
