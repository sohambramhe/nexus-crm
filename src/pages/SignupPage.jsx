import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useGoogleLogin } from '@react-oauth/google';
import { User, Mail, Lock, Building2, Zap, ArrowRight } from 'lucide-react';
import { useCrm } from '../context/CrmContext';

export default function SignupPage() {
    const { signupUser, demoLogin } = useCrm();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        email: '',
        password: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        signupUser(formData);
        navigate('/dashboard', { replace: true });
    };

    // Real Google OAuth Login Popup
    const handleGoogleSignup = useGoogleLogin({
        onSuccess: async (tokenResponse) => {
            try {
                const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                    headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
                });
                const profile = await res.json();
                signupUser({
                    name: profile.name,
                    email: profile.email,
                    company: 'Google Workspace',
                });
                navigate('/dashboard', { replace: true });
            } catch (error) {
                console.error('Google Signup Error:', error);
                alert('Google account details fetch karne mein error aaya.');
            }
        },
        onError: () => {
            alert('Google Sign-In cancel ya fail ho gaya.');
        },
    });

    // Instant Demo Login
    const handleDemoLogin = () => {
        demoLogin();
        navigate('/dashboard', { replace: true });
    };

    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center p-3" style={{ background: 'linear-gradient(135deg, #f4f7fe 0%, #e2e8f0 100%)' }}>
            <div className="card border-0 shadow-lg rounded-4 p-4 p-md-5 w-100" style={{ maxWidth: 460 }}>
                <div className="text-center mb-4">
                    <div className="bg-primary text-white fw-bold rounded-3 d-inline-flex align-items-center justify-content-center mb-3" style={{ width: 44, height: 44, fontSize: '1.2rem' }}>
                        N
                    </div>
                    <h4 className="fw-bold mb-1">Create your Nexus CRM Account</h4>
                    <p className="text-muted small mb-0">Start managing leads, deals, and revenue in seconds</p>
                </div>

                {/* Real Google OAuth Button */}
                <button
                    type="button"
                    onClick={() => handleGoogleSignup()}
                    className="btn btn-outline-secondary w-100 d-flex align-items-center justify-content-center gap-2 py-2 rounded-3 mb-3 fw-medium"
                >
                    <svg width="18" height="18" viewBox="0 0 48 48">
                        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                    </svg>
                    Continue with Google
                </button>

                <div className="d-flex align-items-center gap-2 my-3">
                    <hr className="flex-grow-1 m-0" />
                    <span className="text-muted small">or sign up with email</span>
                    <hr className="flex-grow-1 m-0" />
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label small fw-semibold">Full Name</label>
                        <div className="input-group">
                            <span className="input-group-text bg-light border-end-0 text-muted"><User size={16} /></span>
                            <input
                                type="text"
                                required
                                className="form-control bg-light border-start-0"
                                placeholder="Soham Bramhe"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="mb-3">
                        <label className="form-label small fw-semibold">Company / Workspace Name</label>
                        <div className="input-group">
                            <span className="input-group-text bg-light border-end-0 text-muted"><Building2 size={16} /></span>
                            <input
                                type="text"
                                required
                                className="form-control bg-light border-start-0"
                                placeholder="Nexus Tech Pvt Ltd"
                                value={formData.company}
                                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="mb-3">
                        <label className="form-label small fw-semibold">Work Email</label>
                        <div className="input-group">
                            <span className="input-group-text bg-light border-end-0 text-muted"><Mail size={16} /></span>
                            <input
                                type="email"
                                required
                                className="form-control bg-light border-start-0"
                                placeholder="name@company.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="mb-4">
                        <label className="form-label small fw-semibold">Password</label>
                        <div className="input-group">
                            <span className="input-group-text bg-light border-end-0 text-muted"><Lock size={16} /></span>
                            <input
                                type="password"
                                required
                                minLength={6}
                                className="form-control bg-light border-start-0"
                                placeholder="Create a strong password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary w-100 py-2 fw-semibold rounded-3 d-flex align-items-center justify-content-center gap-2 mb-3">
                        Create Account <ArrowRight size={16} />
                    </button>
                </form>

                {/* Demo Login Button */}
                <button
                    type="button"
                    onClick={handleDemoLogin}
                    className="btn btn-light border w-100 py-2 small fw-medium text-secondary d-flex align-items-center justify-content-center gap-1 mb-3"
                >
                    <Zap size={14} className="text-warning" /> Instant Demo Login (No Password)
                </button>

                <p className="text-center text-muted small mb-0">
                    Already have an account? <Link to="/login" className="text-primary fw-semibold text-decoration-none">Sign In</Link>
                </p>
            </div>
        </div>
    );
}