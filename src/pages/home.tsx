import { Link } from 'react-router-dom';

const Home = () => {
    const processSteps = [
        {
            step: '01',
            title: 'Hand Selection',
            description: 'Every spice is carefully hand-picked from trusted farms across India.',
        },
        {
            step: '02',
            title: 'Traditional Sourcing',
            description: 'We source directly from generations-old spice farmers.',
        },
        {
            step: '03',
            title: 'Stone Grinding',
            description: 'Traditional stone mills preserve natural oils and aroma.',
        },
        {
            step: '04',
            title: 'Quality Assurance',
            description: 'Each batch undergoes rigorous testing for purity.',
        },
    ];

    const whyArommaFeatures = [
        {
            title: 'Pure Authenticity',
            description: 'No additives, no preservatives, no artificial colors.',
            icon: '✓',
        },
        {
            title: 'Rich Aroma',
            description: 'Slow grinding locks in essential oils.',
            icon: '🔥',
        },
        {
            title: 'Peak Freshness',
            description: 'Small-batch processing ensures aromatic peak.',
            icon: '⏰',
        },
        {
            title: 'No Compromise',
            description: 'Quality is our promise, tradition is our method.',
            icon: '⭐',
        },
    ];

    return (
        <>
            {/* Hero Section */}
            <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
                {/* Background */}
                <div className="absolute inset-0 bg-gradient-warm"></div>
                <div className="absolute inset-0 bg-texture-paper opacity-50"></div>

                {/* Decorative elements */}
                <div className="absolute top-20 left-10 w-32 h-32 bg-saffron-200/30 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 right-10 w-48 h-48 bg-cardamom-200/20 rounded-full blur-3xl"></div>
                <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-turmeric-200/30 rounded-full blur-2xl"></div>

                <div className="relative z-10 container-narrow mx-auto px-6 text-center py-32">
                    <span className="label-tag mb-6 inline-block animate-fade-in">Pure Indian Spices</span>

                    <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium text-charcoal-700 mb-6 animate-slide-up text-balance">
                        Rooted in Tradition.
                        <br />
                        <span className="text-gradient">Rich in Aroma.</span>
                    </h1>

                    <p className="font-sans text-lg md:text-xl text-charcoal-500 max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up animate-delay-100">
                        Experience the authentic taste of India with our hand-selected,
                        traditionally ground spices. Each jar carries generations of
                        wisdom and the warmth of Indian kitchens.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up animate-delay-200">
                        <Link to="/products" className="btn-primary">
                            Explore Our Spices
                        </Link>
                        <a href="#about" className="btn-secondary">
                            Our Story
                        </a>
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-cinnamon-400">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="section-padding bg-white texture-overlay">
                <div className="relative z-10 container-narrow mx-auto">
                    <div className="text-center mb-16">
                        <span className="label-tag mb-4 inline-block">Our Heritage</span>
                        <h2 className="font-serif text-charcoal-700 mb-6">
                            The Story of Aromma
                        </h2>
                        <div className="divider"></div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <p className="text-lg text-charcoal-600 leading-relaxed">
                                In the heart of India, where spices have been traded for millennia,
                                <strong className="text-cinnamon-600"> Aromma </strong>
                                was born from a simple belief: the best spices come from patience,
                                tradition, and an unwavering commitment to purity.
                            </p>
                            <p className="text-charcoal-500 leading-relaxed">
                                We work directly with farming families who have cultivated spices
                                for generations. From the misty hills of Kerala to the sun-drenched
                                fields of Rajasthan, each spice tells a story of the land.
                            </p>
                            <p className="text-charcoal-500 leading-relaxed">
                                Every Aromma spice is stone-ground using methods passed down
                                through centuries. This isn't just food. It's heritage, captured in a jar.
                            </p>
                        </div>

                        <div className="relative">
                            <div className="bg-gradient-to-br from-saffron-100 to-cream-200 rounded-3xl p-8 md:p-12">
                                <div className="grid grid-cols-2 gap-6 text-center">
                                    <div className="space-y-2">
                                        <span className="font-serif text-4xl md:text-5xl font-medium text-cinnamon-500">18+</span>
                                        <p className="font-sans text-sm text-charcoal-500 uppercase tracking-wider">Pure Spices</p>
                                    </div>
                                    <div className="space-y-2">
                                        <span className="font-serif text-4xl md:text-5xl font-medium text-cinnamon-500">100%</span>
                                        <p className="font-sans text-sm text-charcoal-500 uppercase tracking-wider">Natural</p>
                                    </div>
                                    <div className="space-y-2">
                                        <span className="font-serif text-4xl md:text-5xl font-medium text-cinnamon-500">0</span>
                                        <p className="font-sans text-sm text-charcoal-500 uppercase tracking-wider">Additives</p>
                                    </div>
                                    <div className="space-y-2">
                                        <span className="font-serif text-4xl md:text-5xl font-medium text-cinnamon-500">∞</span>
                                        <p className="font-sans text-sm text-charcoal-500 uppercase tracking-wider">Tradition</p>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-turmeric-200 rounded-full -z-10"></div>
                            <div className="absolute -top-4 -left-4 w-16 h-16 bg-cardamom-100 rounded-full -z-10"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section id="process" className="section-padding bg-charcoal-700 text-cream-50">
                <div className="container-narrow mx-auto">
                    <div className="text-center mb-16">
                        <span className="inline-block px-3 py-1 text-xs font-sans font-medium uppercase tracking-wider bg-saffron-500/20 text-saffron-300 rounded-full mb-4">
                            Our Process
                        </span>
                        <h2 className="font-serif text-cream-50 mb-6">
                            From Farm to Your Kitchen
                        </h2>
                        <p className="font-sans text-cream-300 max-w-2xl mx-auto">
                            Every step honors the tradition of spice-making while ensuring the highest standards.
                        </p>
                        <div className="w-24 h-1 bg-gradient-to-r from-saffron-400 to-cardamom-500 rounded-full mx-auto my-8"></div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {processSteps.map((step) => (
                            <div
                                key={step.step}
                                className="relative bg-charcoal-600/50 rounded-2xl p-8 border border-charcoal-500/30 hover:border-saffron-500/30 transition-colors duration-300"
                            >
                                <span className="absolute -top-4 left-8 font-serif text-6xl font-bold text-saffron-500/20">
                                    {step.step}
                                </span>
                                <div className="relative">
                                    <h3 className="font-serif text-xl text-cream-50 mb-3 mt-4">
                                        {step.title}
                                    </h3>
                                    <p className="font-sans text-cream-300 leading-relaxed">
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Aromma Section */}
            <section id="why-aromma" className="section-padding bg-white texture-overlay">
                <div className="relative z-10 container-narrow mx-auto">
                    <div className="text-center mb-16">
                        <span className="label-tag mb-4 inline-block">The Aromma Difference</span>
                        <h2 className="font-serif text-charcoal-700 mb-6">
                            Why Choose Aromma?
                        </h2>
                        <p className="font-sans text-charcoal-500 max-w-2xl mx-auto">
                            In a world of shortcuts, we choose the long road—because your
                            food deserves spices that are as authentic as your recipes.
                        </p>
                        <div className="divider"></div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {whyArommaFeatures.map((feature) => (
                            <div
                                key={feature.title}
                                className="flex gap-5 p-6 rounded-2xl bg-gradient-to-br from-cream-50 to-saffron-50/30 border border-saffron-100 hover:shadow-warm transition-shadow duration-300"
                            >
                                <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-saffron-400 to-cinnamon-500 rounded-xl flex items-center justify-center text-cream-50 text-2xl">
                                    {feature.icon}
                                </div>
                                <div>
                                    <h3 className="font-serif text-xl text-charcoal-700 mb-2">
                                        {feature.title}
                                    </h3>
                                    <p className="font-sans text-charcoal-500 leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Quote */}
                    <div className="mt-16 text-center bg-gradient-to-r from-saffron-50 via-cream-100 to-turmeric-50 rounded-3xl p-8 md:p-12">
                        <p className="font-serif text-2xl md:text-3xl text-charcoal-600 italic mb-4">
                            "The aroma of good spices is the soul of Indian cooking."
                        </p>
                        <p className="font-sans text-sm text-cinnamon-600 uppercase tracking-wider">
                            — The Aromma Philosophy
                        </p>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding bg-cream-100">
                <div className="container-narrow mx-auto text-center">
                    <h2 className="font-serif text-charcoal-700 mb-6">
                        Ready to Transform Your Kitchen?
                    </h2>
                    <p className="font-sans text-charcoal-500 max-w-xl mx-auto mb-8">
                        Discover our complete collection of hand-selected, traditionally ground spices.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link to="/products" className="btn-primary">
                            View All Products
                        </Link>
                        <Link to="/contact" className="btn-secondary">
                            Get In Touch
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
