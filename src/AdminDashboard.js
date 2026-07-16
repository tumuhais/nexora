import React, { useEffect, useState } from 'react';
import { db, auth } from './firebase'; 
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import './AdminDashboard.css'; 

const AdminDashboard = () => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState(null);
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Listen for Authentication state changes
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (!currentUser) {
        setInquiries([]);
        setLoading(false);
      }
    });
    return () => unsubscribeAuth();
  }, []);

  // Listen to Firestore real-time updates when logged in
  useEffect(() => {
    if (!user) return;

    setLoading(true);
    const q = query(collection(db, 'contacts'), orderBy('createdAt', 'desc'));

    const unsubscribeData = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setInquiries(data);
      setLoading(false);
    }, (error) => {
      console.error("Database access error: ", error);
      setAuthError("Database access denied. Check security rules.");
      setLoading(false);
    });

    return () => unsubscribeData();
  }, [user]);

  // Handle Sign In
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      // Clear credentials inputs
      setEmail('');
      setPassword('');
    } catch (err) {
      console.error(err);
      setAuthError('Invalid credentials. Access Denied.');
    } finally {
      setAuthLoading(false);
    }
  };

  // Handle Sign Out
  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error("Sign out failed: ", err);
    }
  };

  // --- Render Password Gate if Not Authenticated ---
  if (!user) {
    return (
      <div className="admin-lock-screen">
        <div className="lock-card">
          <div className="lock-icon-wrapper">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
          </div>
          <h2>Nexora Portal</h2>
          <p>Please log in with administrator credentials.</p>
          
          <form onSubmit={handleLoginSubmit}>
            <input 
              type="email" 
              placeholder="Admin Email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="lock-input"
              required
              disabled={authLoading}
            />
            <input 
              type="password" 
              placeholder="Password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="lock-input"
              required
              disabled={authLoading}
            />
            {authError && <p className="lock-error">{authError}</p>}
            <button type="submit" className="lock-btn" disabled={authLoading}>
              {authLoading ? 'Verifying...' : 'Unlock Console'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // --- Render Main Dashboard once Authenticated ---
  if (loading) return <div className="admin-loading">Establishing secure connection...</div>;

  return (
    <div className="admin-dashboard">
      <div className="admin-nav-header">
        <div>
          <h2 className="admin-title">Client Project Requests</h2>
          <p className="admin-subtitle">Active Inquiries: {inquiries.length}</p>
        </div>
        <button className="logout-btn" onClick={handleLogout}>Lock Console</button>
      </div>

      <div className="inquiries-list">
        {inquiries.length === 0 ? (
          <p className="no-data">No project requests received yet.</p>
        ) : (
          inquiries.map((item) => (
            <div key={item.id} className="inquiry-card">
              <div className="inquiry-header">
                <h3>{item.subject || 'No Subject'}</h3>
                <span className="inquiry-date">
                  {item.createdAt?.toDate().toLocaleString() || 'Just now'}
                </span>
              </div>
              <div className="inquiry-details">
                <p><strong>From:</strong> {item.name} ({item.email})</p>
                <p className="inquiry-message"><strong>Message:</strong> {item.message}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;