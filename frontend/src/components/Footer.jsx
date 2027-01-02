import { useState } from 'react'
import { Mail, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'

function Footer() {
    const [showMessage, setShowMessage] = useState(false)

    return (
        <footer className="bg-chocolate text-cream mt-20">

            <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">

                {/* Brand */}
                <div>
                    <h2 className="font-heading text-4xl font-bold mb-5">
                        crumbly<span className="text-caramel">.</span>
                    </h2>

                    <p className="text-cream/70 text-sm leading-8 max-w-xs">
                        Every celebration deserves something sweet.
                        Handcrafted desserts, made to turn little moments
                        into beautiful memories.
                    </p>

                    <div className="flex items-center gap-2 mt-6 text-caramel text-sm">
                        <Heart size={15} />
                        <span>Made with love, baked with joy.</span>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="font-semibold text-lg mb-6">Explore</h3>

                    <div className="flex flex-col gap-4 text-sm text-cream/70">
                        <Link to="/" className="hover:text-caramel transition">Home</Link>
                        <Link to="/products" className="hover:text-caramel transition">Our Cakes</Link>
                        <Link to="/about" className="hover:text-caramel transition">Our Story</Link>
                        <Link to="/login" className="hover:text-caramel transition">My Account</Link>
                    </div>
                </div>

                {/* Social Media */}
                <div>
                    <h3 className="font-semibold text-lg mb-6">Let's Connect</h3>

                    <p className="text-cream/70 text-sm leading-7 mb-6">
                        Follow our sweet journey and discover
                        something delicious every day.
                    </p>

                    <div className="flex items-center gap-4">

                        {/* Instagram */}
                        <a
                            href="https://www.instagram.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                            className="w-12 h-12 rounded-full border border-cream/30 flex items-center justify-center hover:bg-caramel hover:border-caramel hover:-translate-y-1 transition duration-300"
                        >
                            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
                                <rect
                                    x="3" y="3" width="18" height="18" rx="5"
                                    stroke="currentColor" strokeWidth="1.8"
                                />
                                <circle
                                    cx="12" cy="12" r="4"
                                    stroke="currentColor" strokeWidth="1.8"
                                />
                                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                            </svg>
                        </a>

                        {/* Facebook */}
                        <a
                            href="https://www.facebook.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Facebook"
                            className="w-12 h-12 rounded-full border border-cream/30 flex items-center justify-center hover:bg-caramel hover:border-caramel hover:-translate-y-1 transition duration-300"
                        >
                            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                                <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.8-.1-1.7-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4Z" />
                            </svg>
                        </a>

                        {/* Email */}
                        <button
                            onClick={() => setShowMessage(!showMessage)}
                            aria-label="Email"
                            className="w-12 h-12 rounded-full border border-cream/30 flex items-center justify-center hover:bg-caramel hover:border-caramel hover:-translate-y-1 transition duration-300"
                        >
                            <Mail size={20} />
                        </button>

                    </div>

                    {/* Email Message */}
                    {showMessage && (
                        <div className="mt-5 bg-white/10 border border-white/10 rounded-xl p-4">
                            <p className="text-sm text-cream leading-6">
                                Thanks for wanting to connect with us!
                                Sweet moments start with a hello. 💗
                            </p>
                        </div>
                    )}

                    <p className="text-xs text-cream/50 mt-5">
                        Sweet moments are better shared.
                    </p>
                </div>

            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/15">
                <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-cream/60">

                    <p>
                        &copy; {new Date().getFullYear()} Crumbly. All rights reserved.
                    </p>

                    <p className="flex items-center gap-1">
                        Crafted with <Heart size={12} className="text-caramel" /> for sweet moments.
                    </p>

                </div>
            </div>

        </footer>
    )
}

export default Footer;