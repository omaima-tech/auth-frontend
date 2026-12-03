import { Shield, Zap, Lock } from 'lucide-react';

export default function AuthLeftPanel({ mode }) {
  return (
    <div className="auth-panel-left">
      <div className="left-brand">
        <div className="logo-mark">
          <Shield size={32} color="white" />
        </div>
        <h1>
          {mode === 'login' ? <>Welcome<br />back to <em>AuthFlow</em></> : <>Build secure apps<br />with <em>AuthFlow</em></>}
        </h1>
        <p>
          {mode === 'login'
            ? 'Your session, your data, your security. Sign in to pick up right where you left off.'
            : 'Production-ready MERN authentication. Register today and experience seamless, secure access.'}
        </p>

        <div className="feature-list">
          <div className="feature-item">
            <div className="icon"><Lock size={16} /></div>
            <div className="text">
              <strong>JWT-secured sessions</strong>
              Tokens stored safely, refreshed automatically
            </div>
          </div>
          <div className="feature-item">
            <div className="icon"><Shield size={16} /></div>
            <div className="text">
              <strong>Bcrypt password hashing</strong>
              12-round salt — brute-force resistant
            </div>
          </div>
          <div className="feature-item">
            <div className="icon"><Zap size={16} /></div>
            <div className="text">
              <strong>MongoDB Atlas synced</strong>
              Every login, every update — stored in real-time
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
