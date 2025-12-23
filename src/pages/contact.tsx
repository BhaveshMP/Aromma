const Contact = () => {
    return (
        <div className="pt-24 min-h-screen bg-cream-50">
            {/* Page Header */}
            <section className="section-padding pb-12 bg-gradient-warm">
                <div className="container-narrow mx-auto text-center">
                    <span className="label-tag mb-4 inline-block">Get In Touch</span>
                    <h1 className="font-serif text-4xl md:text-5xl text-charcoal-700 mb-6">
                        Let's Connect
                    </h1>
                    <p className="font-sans text-lg text-charcoal-500 max-w-xl mx-auto">
                        Have questions about our spices? Want to know more about our sourcing?
                        We'd love to hear from you.
                    </p>
                    <div className="divider"></div>
                </div>
            </section>

            {/* Contact Cards */}
            <section className="section-padding pt-8">
                <div className="container-narrow mx-auto">
                    <div className="grid md:grid-cols-3 gap-8 mb-16">
                        <div className="text-center p-8 bg-white rounded-2xl shadow-soft">
                            <div className="w-14 h-14 bg-saffron-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-cinnamon-500">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                                </svg>
                            </div>
                            <h3 className="font-serif text-lg text-charcoal-700 mb-2">Visit Us</h3>
                            <p className="font-sans text-charcoal-500 text-sm">
                                Mumbai, Maharashtra<br />India
                            </p>
                        </div>

                        <div className="text-center p-8 bg-white rounded-2xl shadow-soft">
                            <div className="w-14 h-14 bg-saffron-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-cinnamon-500">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                                </svg>
                            </div>
                            <h3 className="font-serif text-lg text-charcoal-700 mb-2">Email Us</h3>
                            <p className="font-sans text-charcoal-500 text-sm">
                                hello@aromma.in
                            </p>
                        </div>

                        <div className="text-center p-8 bg-white rounded-2xl shadow-soft">
                            <div className="w-14 h-14 bg-saffron-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-cinnamon-500">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                                </svg>
                            </div>
                            <h3 className="font-serif text-lg text-charcoal-700 mb-2">Call Us</h3>
                            <p className="font-sans text-charcoal-500 text-sm">
                                +91 98765 43210
                            </p>
                        </div>
                    </div>

                    {/* Google Form Container - Styled placeholder */}
                    <div className="bg-white rounded-3xl shadow-warm p-8 md:p-12">
                        <div className="text-center mb-8">
                            <h2 className="font-serif text-2xl md:text-3xl text-charcoal-700 mb-4">
                                Send Us a Message
                            </h2>
                            <p className="font-sans text-charcoal-500">
                                Fill out the form below and we'll get back to you within 24 hours.
                            </p>
                        </div>

                        {/* Placeholder container for Google Form iframe */}
                        <div
                            className="w-full min-h-[500px] bg-gradient-to-br from-cream-100 to-saffron-50/30 rounded-2xl border-2 border-dashed border-saffron-200 flex items-center justify-center"
                            id="google-form-container"
                        >
                            <div className="text-center p-8">
                                <div className="text-5xl mb-4">📝</div>
                                <p className="font-serif text-xl text-charcoal-600 mb-2">
                                    Contact Form Coming Soon
                                </p>
                                <p className="font-sans text-sm text-charcoal-400">
                                    Google Form iframe will be embedded here
                                </p>
                                <p className="font-sans text-xs text-charcoal-300 mt-4">
                                    {/* Instructions for embedding */}
                                    Replace this div content with:<br />
                                    <code className="bg-charcoal-100 px-2 py-1 rounded text-charcoal-600">
                                        {'<iframe src="YOUR_GOOGLE_FORM_URL" ...></iframe>'}
                                    </code>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Warm closing */}
                    <div className="text-center mt-16">
                        <p className="font-serif text-xl text-charcoal-600 italic">
                            From our kitchen to yours, with warmth and tradition.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
