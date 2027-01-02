import { Link } from 'react-router-dom';
import { ArrowRight, Heart, CakeSlice, Gift } from 'lucide-react';

function Home() {
    return (
        <main>
            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-6 py-12 md:py-20 grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <span className="inline-block bg-pink text-chocolate px-4 py-2 rounded-full text-xs font-semibold tracking-wider mb-6">
                        MADE WITH LOVE, BAKED WITH JOY
                    </span>

                    <h1 className="font-heading text-5xl md:text-7xl leading-tight text-chocolate mb-6">
                        A little slice
                        <br />
                        of <span className="text-caramel italic">happiness.</span>
                    </h1>

                    <p className="text-muted text-base md:text-lg leading-8 max-w-md mb-8">
                        From dreamy birthday cakes to sweet little treats,
                        make every moment unforgettable with something freshly baked.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <Link
                            to="/products"
                            className="bg-chocolate text-white px-7 py-4 rounded-full inline-flex items-center gap-3 hover:bg-caramel transition"
                        >
                            Explore Our Cakes
                            <ArrowRight size={18} />
                        </Link>

                        <Link
                            to="/about"
                            className="border border-chocolate/30 text-chocolate px-7 py-4 rounded-full hover:bg-pink transition"
                        >
                            Our Story
                        </Link>
                    </div>

                    <div className="flex items-center gap-8 mt-12">
                        <div>
                            <p className="font-heading text-3xl text-chocolate">100%</p>
                            <p className="text-xs text-muted mt-1">Made with love</p>
                        </div>

                        <div className="w-px h-10 bg-pink-dark" />

                        <div>
                            <p className="font-heading text-3xl text-chocolate">Fresh</p>
                            <p className="text-xs text-muted mt-1">Every single day</p>
                        </div>
                    </div>
                </div>

                <div className="relative">
                    <div className="absolute -top-5 -right-5 w-32 h-32 bg-pink rounded-full -z-10" />

                    <img
                        src="https://i.pinimg.com/1200x/3e/ec/cb/3eeccb50e3f974703114b6fb85ad99a7.jpg"
                        alt="Beautiful chocolate celebration cake"
                        className="w-full h-[420px] md:h-[560px] object-cover rounded-[180px_180px_24px_24px] shadow-xl"
                    />

                    <div className="absolute -bottom-6 -left-5 bg-white p-5 rounded-2xl shadow-lg max-w-[210px]">
                        <div className="flex items-center gap-2 mb-2">
                            <Heart size={17} className="text-caramel" />
                            <span className="text-xs font-semibold text-chocolate">A SWEET REMINDER</span>
                        </div>

                        <p className="font-heading text-lg text-chocolate">
                            Every moment deserves a little sweetness.
                        </p>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="bg-white py-20 mt-16">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <span className="text-caramel text-xs font-bold tracking-[0.2em]">
                            SOMETHING FOR EVERY OCCASION
                        </span>

                        <h2 className="font-heading text-4xl md:text-5xl text-chocolate mt-3">
                            Find your sweet moment
                        </h2>

                        <p className="text-muted mt-4">
                            A little something to make your day extra special.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-7">
                        <div className="bg-cream rounded-3xl p-8 text-center hover:-translate-y-2 transition duration-300">
                            <div className="w-16 h-16 bg-pink rounded-full flex items-center justify-center mx-auto mb-5">
                                <CakeSlice size={28} className="text-chocolate" />
                            </div>

                            <h3 className="font-heading text-2xl text-chocolate mb-3">
                                Celebration Cakes
                            </h3>

                            <p className="text-muted text-sm leading-7">
                                Beautiful cakes made for birthdays and unforgettable celebrations.
                            </p>
                        </div>

                        <div className="bg-cream rounded-3xl p-8 text-center hover:-translate-y-2 transition duration-300">
                            <div className="w-16 h-16 bg-pink rounded-full flex items-center justify-center mx-auto mb-5">
                                <Gift size={28} className="text-chocolate" />
                            </div>

                            <h3 className="font-heading text-2xl text-chocolate mb-3">
                                Custom Creations
                            </h3>

                            <p className="text-muted text-sm leading-7">
                                Choose your favorite flavors and create something uniquely yours.
                            </p>
                        </div>

                        <div className="bg-cream rounded-3xl p-8 text-center hover:-translate-y-2 transition duration-300">
                            <div className="w-16 h-16 bg-pink rounded-full flex items-center justify-center mx-auto mb-5">
                                <Heart size={28} className="text-chocolate" />
                            </div>

                            <h3 className="font-heading text-2xl text-chocolate mb-3">
                                Sweet Treats
                            </h3>

                            <p className="text-muted text-sm leading-7">
                                Little desserts and treats to brighten up your everyday moments.
                            </p>
                        </div>
                    </div>

                    <div className="text-center mt-12">
                        <Link
                            to="/products"
                            className="inline-flex items-center gap-2 text-chocolate font-semibold hover:text-caramel transition"
                        >
                            Discover all our products <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Custom Order Section */}
            <section className="max-w-7xl mx-auto px-6 py-20">
                <div className="bg-pink rounded-[32px] px-8 py-14 md:p-16 text-center">
                    <span className="text-xs font-bold tracking-[0.2em] text-chocolate">
                        YOUR CAKE, YOUR WAY
                    </span>

                    <h2 className="font-heading text-4xl md:text-5xl text-chocolate mt-4 mb-5">
                        Dream it. Customize it. Taste it.
                    </h2>

                    <p className="text-chocolate/70 max-w-xl mx-auto leading-7 mb-8">
                        Your celebration is unique, and your cake should be too.
                        Explore our collection and find the perfect treat for your special day.
                    </p>

                    <Link
                        to="/products"
                        className="inline-flex items-center gap-3 bg-chocolate text-white px-8 py-4 rounded-full hover:bg-caramel transition"
                    >
                        Start Exploring <ArrowRight size={18} />
                    </Link>
                </div>
            </section>
        </main>
    );
}

export default Home;