import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, CakeSlice, Minus, Plus } from 'lucide-react';

function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await axios.get(
                    `http://localhost:5000/api/products/${id}`
                );

                setProduct(response.data);
            } catch (err) {
                setError('Unable to load this product. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];

        const existingProduct = cart.find(
            (item) => item.id === product.id
        );

        if (existingProduct) {
            existingProduct.quantity += quantity;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: Number(product.base_price),
                image_url: product.image_url,
                quantity: quantity
            });
        }

        localStorage.setItem('cart', JSON.stringify(cart));

        navigate('/cart');
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-cream flex items-center justify-center">
                <p className="text-muted">Loading product details...</p>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="min-h-screen bg-cream flex flex-col items-center justify-center px-6 text-center">
                <CakeSlice size={50} className="text-caramel mb-4" />

                <h2 className="font-heading text-3xl text-chocolate">
                    Product not found
                </h2>

                <p className="text-muted mt-3">
                    {error || 'This product does not exist.'}
                </p>

                <Link
                    to="/products"
                    className="mt-6 bg-chocolate text-white px-6 py-3 rounded-full hover:bg-caramel transition"
                >
                    Back to Products
                </Link>
            </div>
        );
    }

    return (
        <main className="bg-cream min-h-screen py-16">
            <div className="max-w-6xl mx-auto px-6">

                <Link
                    to="/products"
                    className="inline-flex items-center gap-2 text-muted hover:text-caramel transition mb-10"
                >
                    <ArrowLeft size={18} />
                    Back to Collection
                </Link>

                <div className="grid md:grid-cols-2 gap-12 items-center">

                    <div className="h-[450px] bg-pink/40 rounded-3xl flex items-center justify-center overflow-hidden">
                        {product.image_url ? (
                            <img
                                src={product.image_url}
                                alt={product.name}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                }}
                            />
                        ) : (
                            <CakeSlice size={70} className="text-caramel" />
                        )}
                    </div>

                    <div>
                        <span className="text-caramel text-xs font-bold tracking-[0.2em] uppercase">
                            {product.category_name}
                        </span>

                        <h1 className="font-heading text-4xl md:text-5xl text-chocolate mt-4">
                            {product.name}
                        </h1>

                        <p className="text-muted leading-8 mt-6">
                            {product.description}
                        </p>

                        <p className="font-heading text-3xl text-chocolate mt-8">
                            ${Number(product.base_price).toFixed(2)}
                        </p>

                        <div className="mt-8">
                            <p className="text-sm font-semibold text-chocolate mb-3">
                                Quantity
                            </p>

                            <div className="flex items-center gap-5">
                                <button
                                    onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                                    className="w-10 h-10 rounded-full border border-pink-dark/40 flex items-center justify-center hover:bg-pink transition"
                                >
                                    <Minus size={16} />
                                </button>

                                <span className="text-lg font-semibold text-chocolate">
                                    {quantity}
                                </span>

                                <button
                                    onClick={() => setQuantity((prev) => prev + 1)}
                                    className="w-10 h-10 rounded-full border border-pink-dark/40 flex items-center justify-center hover:bg-pink transition"
                                >
                                    <Plus size={16} />
                                </button>
                            </div>
                        </div>

                        <div className="border-t border-pink mt-8 pt-6">
                            <div className="flex justify-between items-center mb-6">
                                <span className="text-muted">Total</span>

                                <span className="font-heading text-2xl text-chocolate">
                                    ${(Number(product.base_price) * quantity).toFixed(2)}
                                </span>
                            </div>

                            <button
                                onClick={handleAddToCart}
                                className="w-full bg-chocolate text-white py-4 rounded-full hover:bg-caramel transition"
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default ProductDetails;