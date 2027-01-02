import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CakeSlice, Minus, Plus, Trash2 } from 'lucide-react';

function Cart() {
    const [cart, setCart] = useState(() => {
        return JSON.parse(localStorage.getItem('cart')) || [];
    });

    const updateCart = (updatedCart) => {
        setCart(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
    };

    const increaseQuantity = (id) => {
        const updatedCart = cart.map((item) =>
            item.id === id
                ? { ...item, quantity: item.quantity + 1 }
                : item
        );

        updateCart(updatedCart);
    };

    const decreaseQuantity = (id) => {
        const updatedCart = cart.map((item) =>
            item.id === id
                ? { ...item, quantity: Math.max(1, item.quantity - 1) }
                : item
        );

        updateCart(updatedCart);
    };

    const removeProduct = (id) => {
        const updatedCart = cart.filter((item) => item.id !== id);
        updateCart(updatedCart);
    };

    const total = cart.reduce(
        (sum, item) => sum + Number(item.price) * item.quantity,
        0
    );

    return (
        <main className="bg-cream min-h-screen py-16">
            <div className="max-w-6xl mx-auto px-6">

                <div className="text-center mb-12">
                    <span className="text-caramel text-xs font-bold tracking-[0.2em] uppercase">
                        Your Selection
                    </span>

                    <h1 className="font-heading text-4xl md:text-5xl text-chocolate mt-3">
                        My Cart
                    </h1>

                    <p className="text-muted mt-4">
                        Your favorite treats are waiting for you.
                    </p>
                </div>

                {cart.length === 0 ? (
                    <div className="text-center py-16">
                        <CakeSlice
                            size={65}
                            className="text-caramel mx-auto mb-6"
                        />

                        <h2 className="font-heading text-3xl text-chocolate">
                            Your cart is empty
                        </h2>

                        <p className="text-muted mt-3">
                            Looks like you haven't added anything yet.
                        </p>

                        <Link
                            to="/products"
                            className="inline-block mt-8 bg-chocolate text-white px-8 py-3 rounded-full hover:bg-caramel transition"
                        >
                            Explore Products
                        </Link>
                    </div>
                ) : (
                    <div className="grid lg:grid-cols-3 gap-10">

                        {/* Cart Products */}
                        <div className="lg:col-span-2 space-y-5">
                            {cart.map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-white rounded-2xl p-5 flex flex-col sm:flex-row items-center gap-6 shadow-sm"
                                >
                                    <img
                                        src={item.image_url}
                                        alt={item.name}
                                        className="w-32 h-32 object-cover rounded-xl"
                                    />

                                    <div className="flex-grow text-center sm:text-left">
                                        <h2 className="font-heading text-xl text-chocolate">
                                            {item.name}
                                        </h2>

                                        <p className="text-caramel font-semibold mt-2">
                                            ${Number(item.price).toFixed(2)}
                                        </p>

                                        <div className="flex items-center justify-center sm:justify-start gap-4 mt-4">
                                            <button
                                                onClick={() => decreaseQuantity(item.id)}
                                                className="w-8 h-8 rounded-full border border-pink-dark/40 flex items-center justify-center hover:bg-pink transition"
                                            >
                                                <Minus size={14} />
                                            </button>

                                            <span className="font-semibold text-chocolate">
                                                {item.quantity}
                                            </span>

                                            <button
                                                onClick={() => increaseQuantity(item.id)}
                                                className="w-8 h-8 rounded-full border border-pink-dark/40 flex items-center justify-center hover:bg-pink transition"
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="flex flex-col items-center gap-4">
                                        <p className="font-heading text-xl text-chocolate">
                                            ${(Number(item.price) * item.quantity).toFixed(2)}
                                        </p>

                                        <button
                                            onClick={() => removeProduct(item.id)}
                                            className="text-red-400 hover:text-red-600 transition"
                                            title="Remove product"
                                        >
                                            <Trash2 size={19} />
                                        </button>
                                    </div>
                                </div>
                            ))}

                            <Link
                                to="/products"
                                className="inline-block text-caramel hover:text-chocolate transition font-semibold mt-4"
                            >
                                ← Continue Shopping
                            </Link>
                        </div>

                        {/* Order Summary */}
                        <div className="bg-white rounded-2xl p-7 shadow-sm h-fit">
                            <h2 className="font-heading text-2xl text-chocolate mb-6">
                                Order Summary
                            </h2>

                            <div className="flex justify-between text-muted mb-4">
                                <span>Items</span>
                                <span>
                                    {cart.reduce((sum, item) => sum + item.quantity, 0)}
                                </span>
                            </div>

                            <div className="border-t border-pink pt-5 flex justify-between items-center">
                                <span className="font-semibold text-chocolate">
                                    Total
                                </span>

                                <span className="font-heading text-2xl text-caramel">
                                    ${total.toFixed(2)}
                                </span>
                            </div>

                            <button
                                disabled
                                className="w-full mt-8 bg-chocolate/50 text-white py-4 rounded-full cursor-not-allowed"
                            >
                                Proceed to Checkout — Coming Soon
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}

export default Cart;