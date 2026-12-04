import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../components/Logo.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function SplashPage() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (loading) return;
    const t = setTimeout(() => navigate(user ? '/home' : '/login', { replace: true }), 2200);
    return () => clearTimeout(t);
  }, [loading, user, navigate]);

  return (
    <div className="phone splash center-screen">
      <Logo size="lg" />
      <p className="tag">Your mental wellness companion</p>
    </div>
  );
}
