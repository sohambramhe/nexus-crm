import { Link } from 'react-router-dom';
import { AlertTriangle, Home, UserPlus } from 'lucide-react';
import { useCrm } from '../context/CrmContext';

export default function NotFoundPage() {
    const { isAuthenticated } = useCrm();

    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center p-3" style={{ backgroundColor: '#f4f7fe' }}>
            <div className="card border-0 shadow-lg rounded-4 p-4 p-md-5 text-center" style={{ maxWidth: 480 }}>
                <div className="bg-danger-subtle text-danger rounded-circle d-inline-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: 68, height: 68 }}>
                    <AlertTriangle size={34} />
                </div>

                <h1 className="display-3 fw-bold text-dark mb-1">404</h1>
                <h5 className="fw-bold mb-2">Page Not Found</h5>
                <p className="text-muted small mb-4">
                    Oops! The URL you entered does not exist or has been moved in Nexus CRM.
                </p>

                <div className="d-flex flex-wrap justify-content-center gap-2">
                    {isAuthenticated ? (
                        <Link to="/dashboard" className="btn btn-primary px-4 py-2 rounded-3 d-inline-flex align-items-center gap-2 fw-medium">
                            <Home size={16} /> Back to Dashboard
                        </Link>
                    ) : (
                        <Link to="/signup" className="btn btn-primary px-4 py-2 rounded-3 d-inline-flex align-items-center gap-2 fw-medium">
                            <UserPlus size={16} /> Go to Sign Up
                        </Link>
                    )}
                    <Link to="/login" className="btn btn-outline-secondary px-4 py-2 rounded-3 fw-medium">
                        Sign In
                    </Link>
                </div>
            </div>
        </div>
    );
}
