import { useEffect, useState } from 'react';
import axios from 'axios';
import { Search, CakeSlice } from 'lucide-react';

function Products() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/products');
                setProducts(response.data);
            } catch (err) {
                setError('Unable to load our products. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const availableProducts = products.filter((product) => {
        const matchesSearch =
            product.name.toLowerCase().includes(search.toLowerCase()) ||
            product.category_name.toLowerCase().includes(search.toLowerCase());

        return product.is_available === 1 && matchesSearch;
    });

    return (
        <main className="bg-cream min-h-screen">

            {/* Page Header */}
            <section className="text-center px-6 py-16 md:py-20">
                <span className="text-caramel text-xs font-bold tracking-[0.2em]">
                    MADE FRESH WITH LOVE
                </span>

                <h1 className="font-heading text-5xl md:text-6xl text-chocolate mt-4">
                    Our Sweet Collection
                </h1>

                <p className="text-muted mt-5 max-w-xl mx-auto leading-7">
                    Discover our delicious cakes and sweet creations,
                    made to bring a little happiness to every moment.
                </p>
            </section>

            {/* Search */}
            <section className="max-w-7xl mx-auto px-6 pb-8">
                <div className="max-w-md mx-auto relative">
                    <Search
                        size={20}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                    />

                    <input
                        type="text"
                        placeholder="Search cakes and desserts..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-white border border-pink-dark/30 rounded-full py-4 pl-12 pr-5 outline-none focus:border-caramel transition"
                    />
                </div>
            </section>

            {/* Products */}
            <section className="max-w-7xl mx-auto px-6 pb-24">

                {loading && (
                    <p className="text-center text-muted py-16">
                        Loading our sweet collection...
                    </p>
                )}

                {error && (
                    <p className="text-center text-red-500 py-16">
                        {error}
                    </p>
                )}

                {!loading && !error && availableProducts.length === 0 && (
                    <div className="text-center py-16">
                        <CakeSlice
                            size={45}
                            className="mx-auto text-caramel mb-4"
                        />

                        <h2 className="font-heading text-2xl text-chocolate">
                            No products found
                        </h2>

                        <p className="text-muted mt-2">
                            Try searching for something else.
                        </p>
                    </div>
                )}

                {!loading && !error && availableProducts.length > 0 && (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

                        {availableProducts.map((product) => (
                            <div
                                key={product.id}
                                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300"
                            >
                                <div className="h-64 bg-pink/40 flex items-center justify-center overflow-hidden relative">
                                    <img
                                        src={product.image_url}
                                        alt={product.name}
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            e.currentTarget.style.display = 'none';
                                        }}
                                    />

                                    <CakeSlice
                                        size={45}
                                        className="absolute text-caramel"
                                    />
                                </div>

                                <div className="p-7">
                                    <span className="text-caramel text-xs font-bold tracking-wider uppercase">
                                        {product.category_name}
                                    </span>

                                    <h2 className="font-heading text-2xl text-chocolate mt-2">
                                        {product.name}
                                    </h2>

                                    <p className="text-muted text-sm leading-6 mt-3 min-h-12">
                                        {product.description}
                                    </p>

                                    <div className="flex items-center justify-between mt-6 pt-5 border-t border-pink">
                                        <span className="font-heading text-2xl text-chocolate">
                                            ${Number(product.base_price).toFixed(2)}
                                        </span>

                                        <button
                                            className="bg-chocolate text-white px-5 py-3 rounded-full text-sm hover:bg-caramel transition"
                                            onClick={() => alert('Product details coming soon!')}
                                        >
                                            View Details
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}

                    </div>
                )}
            </section>
        </main>
    );
}

export default Products;