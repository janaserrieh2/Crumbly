import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Mail, Lock } from 'lucide-react';

function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [error, setError] = useState('');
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
        setLoading(true);

        try {
            const response = await axios.post(
                'http://localhost:5000/api/auth/login',
                formData
            );

            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.user));

            navigate('/');
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Invalid email or password. Please try again.'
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
                        Welcome Back
                    </span>

                    <h1 className="font-heading text-4xl text-chocolate mt-3">
                        Sign In
                    </h1>

                    <p className="text-muted mt-3">
                        Welcome back to Crumbly. Let's make something sweet!
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="bg-white rounded-3xl p-8 shadow-sm space-y-5"
                >
                    <div>
                        <label className="block text-sm font-semibold text-chocolate mb-2">
                            Email Address
                        </label>

                        <div className="relative">
                            <Mail
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-caramel"
                            />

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
                            Password
                        </label>

                        <div className="relative">
                            <Lock
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-caramel"
                            />

                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                placeholder="Enter your password"
                                className="w-full border border-pink-dark/30 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-caramel"
                            />
                        </div>
                    </div>

                    {error && (
                        <p className="text-red-500 text-sm text-center">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-chocolate text-white py-4 rounded-full hover:bg-caramel transition disabled:opacity-50"
                    >
                        {loading ? 'Signing In...' : 'Sign In'}
                    </button>

                    <p className="text-center text-sm text-muted">
                        Don't have an account?{' '}
                        <Link
                            to="/signup"
                            className="text-caramel font-semibold hover:text-chocolate"
                        >
                            Create Account
                        </Link>
                    </p>
                </form>
            </div>
        </main>
    );
}

export default Login;