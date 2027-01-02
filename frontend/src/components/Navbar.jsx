import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [user, setUser] = useState(null);

    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const savedUser = localStorage.getItem('user');

        if (savedUser) {
            setUser(JSON.parse(savedUser));
        } else {
            setUser(null);
        }
    }, [location]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');

        setUser(null);
        setMenuOpen(false);

        navigate('/');
    };

    return (
        <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-md border-b border-pink/60">
            <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                <Link to="/" className="font-heading text-3xl font-bold text-chocolate">
                    crumbly<span className="text-caramel">.</span>
                </Link>

                <div className="hidden md:flex items-center gap-9 text-sm font-medium text-chocolate">
                    <Link to="/" className="hover:text-caramel transition">Home</Link>
                    <Link to="/products" className="hover:text-caramel transition">Our Cakes</Link>
                    <Link to="/about" className="hover:text-caramel transition">Our Story</Link>
                </div>

                <div className="hidden md:flex items-center gap-5">

                    {user ? (
                        <>
                            <span className="text-sm font-medium text-chocolate">
                                Hello, {user.full_name}
                            </span>

                            <button
                                onClick={handleLogout}
                                className="text-sm font-medium hover:text-caramel transition"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="text-sm font-medium hover:text-caramel transition">
                                Sign In
                            </Link>

                            <Link to="/signup" className="text-sm font-medium hover:text-caramel transition">
                                Sign Up
                            </Link>
                        </>
                    )}

                    <Link
                        to="/cart"
                        className="bg-chocolate text-white px-5 py-3 rounded-full flex items-center gap-2 text-sm hover:bg-caramel transition"
                    >
                        <ShoppingBag size={17} />
                        My Cart
                    </Link>
                </div>

                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden text-chocolate"
                    aria-label="Toggle menu"
                >
                    {menuOpen ? <X size={25} /> : <Menu size={25} />}
                </button>
            </nav>

            {menuOpen && (
                <div className="md:hidden px-6 pb-5 flex flex-col gap-4 text-chocolate">

                    <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
                    <Link to="/products" onClick={() => setMenuOpen(false)}>Our Cakes</Link>
                    <Link to="/about" onClick={() => setMenuOpen(false)}>Our Story</Link>

                    {user ? (
                        <>
                            <span className="font-medium">
                                Hello, {user.full_name}
                            </span>

                            <button
                                onClick={handleLogout}
                                className="text-left"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" onClick={() => setMenuOpen(false)}>Sign In</Link>
                            <Link to="/signup" onClick={() => setMenuOpen(false)}>Sign Up</Link>
                        </>
                    )}

                    <Link to="/cart" onClick={() => setMenuOpen(false)}>My Cart</Link>
                </div>
            )}
        </header>
    );
}

export default Navbar;