import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LogOut, Shield, User, KeyRound, Trash2,
  CheckCircle, AlertCircle, Eye, EyeOff, Edit3, Save
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';

const getInitials = (name = '') =>
  name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-US', {
  year: 'numeric', month: 'short', day: 'numeric'
}) : '—';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user, logout, updateUser } = useAuth();

  const [profileForm, setProfileForm] = useState({
    fullName: user?.fullName || '',
    bio: user?.bio || '',
    avatar: user?.avatar || '',
  });
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmNew: '' });
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [changingPw, setChangingPw] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await API.put('/user/profile', profileForm);
      updateUser(data.user);
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirmNew) {
      toast.error('New passwords do not match');
      return;
    }
    if (pwForm.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setChangingPw(true);
    try {
      const { data } = await API.put('/user/change-password', {
        currentPassword: pwForm.currentPassword,
        newPassword: pwForm.newPassword,
      });
      toast.success(data.message);
      setPwForm({ currentPassword: '', newPassword: '', confirmNew: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    } finally {
      setChangingPw(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) { setConfirmDelete(true); return; }
    setDeleting(true);
    try {
      await API.delete('/user/account');
      logout();
      navigate('/login');
      toast.success('Account deleted');
    } catch {
      toast.error('Delete failed');
    } finally {
      setDeleting(false);
      setConfirmDelete(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
    toast.success('Logged out');
  };

  return (
    <div className="app-layout">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-logo">
          <Shield size={20} color="var(--accent-light)" />
          Auth<span>Flow</span>
        </div>
        <div className="nav-right">
          <div className="avatar-sm" title={user?.fullName}>
            {getInitials(user?.fullName)}
          </div>
          <button className="btn btn-ghost" style={{ width: 'auto', padding: '8px 16px', fontSize: '13px' }} onClick={handleLogout}>
            <LogOut size={15} /> Sign out
          </button>
        </div>
      </nav>

      {/* Main */}
      <div className="main-content">

        {/* Profile hero */}
        <div className="card">
          <div className="profile-hero">
            <div className="avatar-lg">{getInitials(user?.fullName)}</div>
            <div className="profile-info">
              <h2>{user?.fullName}</h2>
              <p>@{user?.username} · {user?.email}</p>
              <div style={{ marginTop: '8px', display: 'flex', gap: '8px', alignItems: 'center' }}>
                <span className="badge badge-user">{user?.role}</span>
              </div>
            </div>
          </div>

          <div className="stats-grid">
            <div className="stat-box">
              <div className="label">Member since</div>
              <div className="value" style={{ fontSize: '15px', fontWeight: 600 }}>{formatDate(user?.createdAt)}</div>
            </div>
            <div className="stat-box">
              <div className="label">Total logins</div>
              <div className="value">{user?.loginCount ?? 0}</div>
            </div>
            <div className="stat-box">
              <div className="label">Last sign-in</div>
              <div className="value" style={{ fontSize: '15px', fontWeight: 600 }}>{formatDate(user?.lastLogin)}</div>
            </div>
          </div>
        </div>

        {/* Edit profile */}
        <div className="card">
          <div className="card-title"><Edit3 size={16} color="var(--accent-light)" /> Edit profile</div>
          <form onSubmit={handleProfileSave}>
            <div className="form-group">
              <label>Full name</label>
              <div className="input-wrap">
                <User size={16} className="input-icon" />
                <input
                  type="text" value={profileForm.fullName}
                  onChange={e => setProfileForm({ ...profileForm, fullName: e.target.value })}
                  placeholder="Your full name"
                />
              </div>
            </div>
            <div className="form-group">
              <label>Bio <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(optional)</span></label>
              <div className="input-wrap">
                <input
                  type="text" value={profileForm.bio}
                  onChange={e => setProfileForm({ ...profileForm, bio: e.target.value })}
                  placeholder="A short bio about yourself"
                  style={{ paddingLeft: '14px' }}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Avatar URL <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(optional)</span></label>
              <div className="input-wrap">
                <input
                  type="url" value={profileForm.avatar}
                  onChange={e => setProfileForm({ ...profileForm, avatar: e.target.value })}
                  placeholder="https://example.com/photo.jpg"
                  style={{ paddingLeft: '14px' }}
                />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button type="submit" className="btn btn-primary" style={{ maxWidth: '180px' }} disabled={saving}>
                {saving ? <><span className="spinner" /> Saving…</> : <><Save size={15} /> Save changes</>}
              </button>
            </div>
          </form>
        </div>

        {/* Change password */}
        <div className="card">
          <div className="card-title"><KeyRound size={16} color="var(--accent-light)" /> Change password</div>
          <form onSubmit={handlePasswordChange}>
            <div className="form-group">
              <label>Current password</label>
              <div className="input-wrap">
                <KeyRound size={16} className="input-icon" />
                <input
                  type={showCurrent ? 'text' : 'password'}
                  value={pwForm.currentPassword}
                  onChange={e => setPwForm({ ...pwForm, currentPassword: e.target.value })}
                  placeholder="Enter current password"
                  required
                />
                <button type="button" className="input-toggle" onClick={() => setShowCurrent(!showCurrent)}>
                  {showCurrent ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>New password</label>
                <div className="input-wrap">
                  <KeyRound size={16} className="input-icon" />
                  <input
                    type={showNew ? 'text' : 'password'}
                    value={pwForm.newPassword}
                    onChange={e => setPwForm({ ...pwForm, newPassword: e.target.value })}
                    placeholder="New password"
                    required
                  />
                  <button type="button" className="input-toggle" onClick={() => setShowNew(!showNew)}>
                    {showNew ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>
              <div className="form-group">
                <label>Confirm new password</label>
                <div className="input-wrap">
                  <KeyRound size={16} className="input-icon" />
                  <input
                    type={showNew ? 'text' : 'password'}
                    value={pwForm.confirmNew}
                    onChange={e => setPwForm({ ...pwForm, confirmNew: e.target.value })}
                    placeholder="Repeat new password"
                    required
                  />
                </div>
              </div>
            </div>
            <button type="submit" className="btn btn-primary" style={{ maxWidth: '200px' }} disabled={changingPw}>
              {changingPw ? <><span className="spinner" /> Updating…</> : <><CheckCircle size={15} /> Update password</>}
            </button>
          </form>
        </div>

        {/* Danger zone */}
        <div className="card" style={{ borderColor: 'rgba(248,113,113,0.2)' }}>
          <div className="card-title" style={{ color: 'var(--danger)' }}>
            <AlertCircle size={16} /> Danger zone
          </div>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
            Deleting your account is permanent and cannot be undone. All your data will be removed from MongoDB.
          </p>
          {confirmDelete && (
            <div className="alert alert-error" style={{ marginBottom: '12px' }}>
              <AlertCircle size={16} /> Are you sure? Click the button again to confirm deletion.
            </div>
          )}
          <button
            className="btn btn-danger"
            style={{ maxWidth: '200px' }}
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? <><span className="spinner" /> Deleting…</> : <><Trash2 size={15} /> Delete account</>}
          </button>
        </div>

      </div>
    </div>
  );
}
