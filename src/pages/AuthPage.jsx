import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import { Rocket, Lock, Mail, User } from 'lucide-react';
import { useCrm } from '../context/CrmContext';

export default function AuthPage() {
    const [isSignUp, setIsSignUp] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { setCurrentUser } = useCrm();
    const navigate = useNavigate();

    // Google OAuth 2.0 Success Handler
    const handleGoogleSuccess = (credentialResponse) => {
        const decoded = jwtDecode(credentialResponse.credential);
        setCurrentUser((prev) => ({
            ...prev,
            name: decoded.name,
            email: decoded.email,
            picture: decoded.picture,
            role: 'Admin',
        }));
        navigate('/dashboard');
    };

    // Email Login / Sign Up Form Handler
    const handleFormSubmit = (e) => {
        e.preventDefault();
        const displayName = isSignUp && name.trim() ? name.trim() : email.split('@')[0];
        setCurrentUser((prev) => ({
            ...prev,
            name: displayName.charAt(0).toUpperCase() + displayName.slice(1),
            email,
            picture: null,
            role: 'Admin',
        }));
        navigate('/dashboard');
    };

    // Instant Demo Login (Recruiters ke liye)
    const handleDemoLogin = () => {
        setCurrentUser((prev) => ({
            ...prev,
            name: 'Vedant Bramhe',
            email: 'vedantbramhe@nexuscrm.in',
            picture: null,
            role: 'Admin',
        }));
        navigate('/dashboard');
    };

    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center p-3" style={{ backgroundColor: '#162032' }}>
            <div className="card border-0 shadow-lg rounded-4 p-4" style={{ maxWidth: 420, width: '100%' }}>
                <div className="text-center mb-3">
                    <div className="bg-primary text-white fw-bold rounded-3 d-inline-flex align-items-center justify-content-center mb-2" style={{ width: 44, height: 44 }}>
                        N
                    </div>
                    <h4 className="fw-bold mb-1">{isSignUp ? 'Create Nexus Account' : 'Welcome to Nexus CRM'}</h4>
                    <p className="text-muted small mb-0">
                        {isSignUp ? 'Sign up to start managing your leads & pipeline' : 'Sign in to your sales workspace'}
                    </p>
                </div>

                {/* Google OAuth 2.0 Sign-In Button */}
                <div className="d-flex justify-content-center my-2">
                    <GoogleLogin
                        onSuccess={handleGoogleSuccess}
                        onError={() => alert('Google Sign-In failed. Please try again.')}
                        text={isSignUp ? 'signup_with' : 'signin_with'}
                        shape="pill"
                        size="large"
                    />
                </div>

                <div className="text-center text-muted small my-2">— or continue with email —</div>

                {/* Email Login / Sign Up Form */}
                <form onSubmit={handleFormSubmit}>
                    {isSignUp && (
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Full Name</label>
                            <div className="input-group input-group-sm">
                                <span className="input-group-text bg-light"><User size={15} /></span>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Vedant Bramhe"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>
                        </div>
                    )}

                    <div className="mb-3">
                        <label className="form-label small fw-semibold">Work Email</label>
                        <div className="input-group input-group-sm">
                            <span className="input-group-text bg-light"><Mail size={15} /></span>
                            <input
                                type="email"
                                className="form-control"
                                placeholder="name@company.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="mb-3">
                        <label className="form-label small fw-semibold">Password</label>
                        <div className="input-group input-group-sm">
                            <span className="input-group-text bg-light"><Lock size={15} /></span>
                            <input
                                type="password"
                                className="form-control"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary w-100 rounded-pill fw-semibold">
                        {isSignUp ? 'Create Account' : 'Sign In'}
                    </button>
                </form>

                {/* Instant Demo Button */}
                <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm w-100 rounded-pill mt-2 fw-medium"
                    onClick={handleDemoLogin}
                >
                    <Rocket size={14} className="me-1" /> Instant Demo Login (No Password)
                </button>

                {/* Toggle Sign In / Sign Up */}
                <div className="text-center mt-3 small">
                    <span className="text-muted">{isSignUp ? 'Already have an account?' : "Don't have an account?"} </span>
                    <button
                        type="button"
                        className="btn btn-link btn-sm p-0 text-decoration-none fw-semibold"
                        onClick={() => setIsSignUp(!isSignUp)}
                    >
                        {isSignUp ? 'Sign In' : 'Sign Up'}
                    </button>
                </div>
            </div>
        </div>
    );
}