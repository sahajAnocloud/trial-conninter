'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import styles from './AuthPage.module.css';

interface SignInForm {
    identifier: string; // email or phone
    password: string;
}

interface SignUpForm {
    name: string;
    email: string;
    phone: string;
    password: string;
    confirmPassword: string;
}

export default function AuthPage() {
    const router = useRouter();
    const [mode, setMode] = useState<'signin' | 'signup'>('signin');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [signInForm, setSignInForm] = useState<SignInForm>({
        identifier: '',
        password: '',
    });

    const [signUpForm, setSignUpForm] = useState<SignUpForm>({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
    });

    const handleSignInChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSignInForm({ ...signInForm, [e.target.name]: e.target.value });
        setError(null);
    };

    const handleSignUpChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSignUpForm({ ...signUpForm, [e.target.name]: e.target.value });
        setError(null);
    };

    const validateSignIn = (): boolean => {
        if (!signInForm.identifier.trim()) {
            setError('Email or phone number is required');
            return false;
        }
        if (!signInForm.password.trim()) {
            setError('Password is required');
            return false;
        }
        return true;
    };

    const validateSignUp = (): boolean => {
        if (!signUpForm.name.trim()) {
            setError('Full name is required');
            return false;
        }
        if (!signUpForm.email.trim()) {
            setError('Email is required');
            return false;
        }
        if (!signUpForm.phone.trim()) {
            setError('Phone number is required');
            return false;
        }
        if (!signUpForm.password.trim()) {
            setError('Password is required');
            return false;
        }
        if (signUpForm.password.length < 6) {
            setError('Password must be at least 6 characters');
            return false;
        }
        if (signUpForm.password !== signUpForm.confirmPassword) {
            setError('Passwords do not match');
            return false;
        }
        return true;
    };

    const handleSignIn = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateSignIn()) return;

        setLoading(true);
        try {
            const res = await fetch('/api/auth/signin', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(signInForm),
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || 'Sign in failed');
            }

            const data = await res.json();
            localStorage.setItem('conninter_token', data.token);

            // Full reload so AuthContext re-reads the fresh token from localStorage
            window.location.href = '/dashboard';
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setLoading(false);
        }
    };

    const handleSignUp = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateSignUp()) return;

        setLoading(true);
        try {
            const res = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: signUpForm.name,
                    email: signUpForm.email,
                    phone: signUpForm.phone,
                    password: signUpForm.password,
                }),
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || 'Sign up failed');
            }

            const data = await res.json();
            localStorage.setItem('conninter_token', data.token);

            // Full reload so AuthContext re-reads the fresh token from localStorage
            window.location.href = '/dashboard';
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            {/* Left side - Branding */}
            <div className={styles.leftPanel}>
                <div className={styles.content}>
                    <Link href="/" className={styles.logo}>
                        <Image
                            src="/LOGO (2).svg"
                            alt="Conninter Logo"
                            width={1465}
                            height={600}
                            style={{ objectFit: 'contain', height: '64px', width: 'auto' }}
                            priority
                        />
                    </Link>

                    <div className={styles.brandContent}>
                        <h1>Welcome to Conninter</h1>
                        <p>Seamless Healthcare Coordination Platform</p>

                        <div className={styles.features}>
                            <div className={styles.feature}>
                                <div className={styles.featureIcon}>✓</div>
                                <span>Schedule meetings with healthcare professionals</span>
                            </div>
                            <div className={styles.feature}>
                                <div className={styles.featureIcon}>✓</div>
                                <span>Connect instantly via WhatsApp or video</span>
                            </div>
                            <div className={styles.feature}>
                                <div className={styles.featureIcon}>✓</div>
                                <span>Manage all your medical appointments in one place</span>
                            </div>
                            <div className={styles.feature}>
                                <div className={styles.featureIcon}>✓</div>
                                <span>Access your dashboard anytime, anywhere</span>
                            </div>
                        </div>
                    </div>

                    <p className={styles.tagline}>Join thousands of users coordinating healthcare seamlessly</p>
                </div>
            </div>

            {/* Right side - Auth Forms */}
            <div className={styles.rightPanel}>
                <div className={styles.formContainer}>
                    {/* Mode Toggle */}
                    <div className={styles.modeToggle}>
                        <button
                            className={`${styles.toggleBtn} ${mode === 'signin' ? styles.active : ''}`}
                            onClick={() => {
                                setMode('signin');
                                setError(null);
                            }}
                        >
                            Sign In
                        </button>
                        <button
                            className={`${styles.toggleBtn} ${mode === 'signup' ? styles.active : ''}`}
                            onClick={() => {
                                setMode('signup');
                                setError(null);
                            }}
                        >
                            Get Started
                        </button>
                    </div>

                    {/* Sign In Form */}
                    {mode === 'signin' && (
                        <form onSubmit={handleSignIn} className={styles.form} noValidate>
                            <h2>Sign In</h2>
                            <p className={styles.subtitle}>Access your Conninter account</p>

                            {error && <div className={styles.errorAlert}>{error}</div>}

                            <div className={styles.formGroup}>
                                <label htmlFor="identifier">Email or Phone Number</label>
                                <input
                                    id="identifier"
                                    name="identifier"
                                    type="text"
                                    value={signInForm.identifier}
                                    onChange={handleSignInChange}
                                    placeholder="your@email.com or +91 XXXXX XXXXX"
                                    disabled={loading}
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="password">Password</label>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    value={signInForm.password}
                                    onChange={handleSignInChange}
                                    placeholder="Enter your password"
                                    disabled={loading}
                                />
                            </div>

                            <div className={styles.rememberForgot}>
                                <label className={styles.checkbox}>
                                    <input type="checkbox" defaultChecked disabled={loading} />
                                    <span>Remember me</span>
                                </label>
                                <a href="#" className={styles.link}>
                                    Forgot password?
                                </a>
                            </div>

                            <button
                                type="submit"
                                className={styles.submitBtn}
                                disabled={loading}
                            >
                                {loading ? 'Signing in...' : 'Sign In'}
                            </button>

                            <div className={styles.divider}>OR</div>

                            <a
                                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210'}?text=${encodeURIComponent('Hi Conninter! I want to sign in to my account. Please assist me.')}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.socialBtn}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.974.529 1.961.812 3.149.813 3.181 0 5.767-2.585 5.767-5.766 0-3.181-2.587-5.765-5.767-5.765zm3.374 8.203c-.147.414-.744.757-1.025.77-.323.015-.739.045-1.121-.144l-.087-.043c-1.397-.686-2.316-2.102-2.386-2.196-.07-.094-.567-.754-.567-1.442 0-.688.361-1.026.491-1.166.13-.14.28-.175.373-.175h.262c.084 0 .197-.031.291.196.114.275.39.95.424 1.02.034.07.056.152.012.242-.045.09-.074.152-.148.243-.074.093-.153.208-.218.269-.074.068-.152.142-.066.291.086.148.383.633.821 1.023.564.502 1.037.658 1.186.732.148.075.234.062.321-.038.087-.1.373-.434.472-.584.099-.151.198-.126.335-.075.137.05.867.411 1.018.486.15.075.25.111.285.174.035.063.035.364-.112.778zM12 2C6.477 2 2 6.477 2 12c0 1.891.524 3.662 1.435 5.176L2 22l5.011-1.315c1.472.846 3.176 1.315 4.989 1.315 5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.63 0-3.156-.47-4.444-1.276l-.319-.199-2.983.782.796-2.911-.218-.348C4.033 14.851 3.5 13.487 3.5 12c0-4.687 3.813-8.5 8.5-8.5s8.5 3.813 8.5 8.5-3.813 8.5-8.5 8.5z" />
                                </svg>
                                Sign in with WhatsApp
                            </a>
                        </form>
                    )}

                    {/* Sign Up Form */}
                    {mode === 'signup' && (
                        <form onSubmit={handleSignUp} className={styles.form} noValidate>
                            <h2>Get Started</h2>
                            <p className={styles.subtitle}>Create your Conninter account</p>

                            {error && <div className={styles.errorAlert}>{error}</div>}

                            <div className={styles.formGroup}>
                                <label htmlFor="name">Full Name</label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    value={signUpForm.name}
                                    onChange={handleSignUpChange}
                                    placeholder="John Doe"
                                    disabled={loading}
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="email">Email Address</label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={signUpForm.email}
                                    onChange={handleSignUpChange}
                                    placeholder="your@email.com"
                                    disabled={loading}
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="phone">Phone Number</label>
                                <input
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    value={signUpForm.phone}
                                    onChange={handleSignUpChange}
                                    placeholder="+91 XXXXX XXXXX"
                                    disabled={loading}
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="signup-password">Password</label>
                                <input
                                    id="signup-password"
                                    name="password"
                                    type="password"
                                    value={signUpForm.password}
                                    onChange={handleSignUpChange}
                                    placeholder="At least 6 characters"
                                    disabled={loading}
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="confirmPassword">Confirm Password</label>
                                <input
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type="password"
                                    value={signUpForm.confirmPassword}
                                    onChange={handleSignUpChange}
                                    placeholder="Re-enter your password"
                                    disabled={loading}
                                />
                            </div>

                            <label className={styles.checkbox}>
                                <input type="checkbox" disabled={loading} required />
                                <span>I agree to the Terms of Service and Privacy Policy</span>
                            </label>

                            <button
                                type="submit"
                                className={styles.submitBtn}
                                disabled={loading}
                            >
                                {loading ? 'Creating account...' : 'Create Account'}
                            </button>

                            <div className={styles.divider}>OR</div>

                            <button type="button" className={styles.socialBtn} disabled={loading}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.974.529 1.961.812 3.149.813 3.181 0 5.767-2.585 5.767-5.766 0-3.181-2.587-5.765-5.767-5.765zm3.374 8.203c-.147.414-.744.757-1.025.77-.323.015-.739.045-1.121-.144l-.087-.043c-1.397-.686-2.316-2.102-2.386-2.196-.07-.094-.567-.754-.567-1.442 0-.688.361-1.026.491-1.166.13-.14.28-.175.373-.175h.262c.084 0 .197-.031.291.196.114.275.39.95.424 1.02.034.07.056.152.012.242-.045.09-.074.152-.148.243-.074.093-.153.208-.218.269-.074.068-.152.142-.066.291.086.148.383.633.821 1.023.564.502 1.037.658 1.186.732.148.075.234.062.321-.038.087-.1.373-.434.472-.584.099-.151.198-.126.335-.075.137.05.867.411 1.018.486.15.075.25.111.285.174.035.063.035.364-.112.778zM12 2C6.477 2 2 6.477 2 12c0 1.891.524 3.662 1.435 5.176L2 22l5.011-1.315c1.472.846 3.176 1.315 4.989 1.315 5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.63 0-3.156-.47-4.444-1.276l-.319-.199-2.983.782.796-2.911-.218-.348C4.033 14.851 3.5 13.487 3.5 12c0-4.687 3.813-8.5 8.5-8.5s8.5 3.813 8.5 8.5-3.813 8.5-8.5 8.5z" />
                                </svg>
                                Sign up with WhatsApp
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
