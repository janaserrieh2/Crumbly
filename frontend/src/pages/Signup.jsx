import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { User, Mail, Phone, Lock } from 'lucide-react';

function Signup() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        full_name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
    });

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        setLoading(true);

        try {
            await axios.post('http://localhost:5000/api/auth/signup', {
                full_name: formData.full_name,
                email: formData.email,
                phone: formData.phone,
                password: formData.password
            });

            setSuccess('Account created successfully! Redirecting to login...');

            setTimeout(() => {
                navigate('/login');
            }, 1500);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to create account. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-cream py-16 px-6">
            <div className="max-w-md mx-auto">

                <div className="text-center mb-10">
                    <span className="text-caramel text-xs font-bold tracking-[0.2em] uppercase">
                        Join Crumbly
                    </span>

                    <h1 className="font-heading text-4xl text-chocolate mt-3">
                        Create Account
                    </h1>

                    <p className="text-muted mt-3">
                        Create an account and make every celebration sweeter.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="bg-white rounded-3xl p-8 shadow-sm space-y-5"
                >
                    <div>
                        <label className="block text-sm font-semibold text-chocolate mb-2">
                            Full Name
                        </label>

                        <div className="relative">
                            <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-caramel" />

                            <input
                                type="text"
                                name="full_name"
                                value={formData.full_name}
                                onChange={handleChange}
                                required
                                placeholder="Your full name"
                                className="w-full border border-pink-dark/30 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-caramel"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-chocolate mb-2">
                            Email Address
                        </label>

                        <div className="relative">
                            <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-caramel" />

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder="you@example.com"
                                className="w-full border border-pink-dark/30 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-caramel"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-chocolate mb-2">
                            Phone Number
                        </label>

                        <div className="relative">
                            <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-caramel" />

                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Your phone number"
                                className="w-full border border-pink-dark/30 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-caramel"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-chocolate mb-2">
                            Password
                        </label>

                        <div className="relative">
                            <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-caramel" />

                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                minLength={6}
                                placeholder="At least 6 characters"
                                className="w-full border border-pink-dark/30 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-caramel"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-chocolate mb-2">
                            Confirm Password
                        </label>

                        <div className="relative">
                            <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-caramel" />

                            <input
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                                placeholder="Enter your password again"
                                className="w-full border border-pink-dark/30 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-caramel"
                            />
                        </div>
                    </div>

                    {error && (
                        <p className="text-red-500 text-sm text-center">
                            {error}
                        </p>
                    )}

                    {success && (
                        <p className="text-green-600 text-sm text-center">
                            {success}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-chocolate text-white py-4 rounded-full hover:bg-caramel transition disabled:opacity-50"
                    >
                        {loading ? 'Creating Account...' : 'Create Account'}
                    </button>

                    <p className="text-center text-sm text-muted">
                        Already have an account?{' '}
                        <Link
                            to="/login"
                            className="text-caramel font-semibold hover:text-chocolate"
                        >
                            Sign In
                        </Link>
                    </p>
                </form>
            </div>
        </main>
    );
}

export default Signup;