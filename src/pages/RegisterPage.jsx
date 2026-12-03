import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, User, AtSign, AlertCircle, UserPlus } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';
import AuthLeftPanel from '../components/AuthLeftPanel';
import PasswordStrength from '../components/PasswordStrength';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    fullName: '', username: '', email: '', password: '', confirmPassword: '',
  });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const validate = () => {
    if (!form.fullName.trim()) return 'Full name is required';
    if (form.username.length < 3) return 'Username must be at least 3 characters';
    if (form.password.length < 6) return 'Password must be at least 6 characters';
    if (form.password !== form.confirmPassword) return 'Passwords do not match';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (err) { setError(err); return; }

    setLoading(true);
    setError('');
    try {
      const { data } = await API.post('/auth/register', {
        fullName: form.fullName,
        username: form.username,
        email: form.email,
        password: form.password,
      });
      login(data.token, data.user);
      toast.success(data.message || 'Account created!');
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout">
      <AuthLeftPanel mode="register" />

      <div className="auth-panel-right">
        <div className="auth-form-box">
          <h2 className="page-heading">Create account</h2>
          <p className="page-subheading">Join AuthFlow — it takes 30 seconds</p>

          {error && (
            <div className="alert alert-error">
              <AlertCircle size={16} /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="fullName">Full name</label>
              <div className="input-wrap">
                <User size={16} className="input-icon" />
                <input
                  id="fullName" name="fullName" type="text"
                  placeholder="Jane Smith"
                  value={form.fullName} onChange={handleChange} required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="username">Username</label>
                <div className="input-wrap">
                  <AtSign size={16} className="input-icon" />
                  <input
                    id="username" name="username" type="text"
                    placeholder="janesmith"
                    value={form.username} onChange={handleChange} required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <div className="input-wrap">
                  <Mail size={16} className="input-icon" />
                  <input
                    id="email" name="email" type="email"
                    placeholder="jane@example.com"
                    value={form.email} onChange={handleChange} required
                    autoComplete="email"
                  />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrap">
                <Lock size={16} className="input-icon" />
                <input
                  id="password" name="password"
                  type={showPass ? 'text' : 'password'}
                  placeholder="Min. 6 characters"
                  value={form.password} onChange={handleChange} required
                  autoComplete="new-password"
                />
                <button type="button" className="input-toggle" onClick={() => setShowPass(!showPass)}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <PasswordStrength password={form.password} />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm password</label>
              <div className="input-wrap">
                <Lock size={16} className="input-icon" />
                <input
                  id="confirmPassword" name="confirmPassword"
                  type={showPass ? 'text' : 'password'}
                  placeholder="Repeat your password"
                  value={form.confirmPassword} onChange={handleChange} required
                  autoComplete="new-password"
                />
              </div>
              {form.confirmPassword && form.password !== form.confirmPassword && (
                <p className="form-error"><AlertCircle size={12} /> Passwords don't match</p>
              )}
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <><span className="spinner" /> Creating account…</> : <><UserPlus size={16} /> Create account</>}
            </button>
          </form>

          <div className="divider">or</div>

          <div className="auth-switch">
            Already have an account?{' '}
            <Link to="/login" className="link">Sign in instead</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
