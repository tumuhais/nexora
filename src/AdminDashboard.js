import React, { useEffect, useState } from 'react';
import { db, auth } from './firebase'; 
import { 
  collection, 
  query, 
  orderBy, 
  onSnapshot, 
  doc, 
  updateDoc, 
  deleteDoc 
} from 'firebase/firestore';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import './AdminDashboard.css'; 

const AdminDashboard = () => {
  const [inquiries, setInquiries] = useState([]);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState(null);
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Active view tab: 'comments' or 'inquiries'
  const [activeTab, setActiveTab] = useState('comments');

  // Listen for Authentication state changes
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (!currentUser) {
        setInquiries([]);
        setComments([]);
        setLoading(false);
      }
    });
    return () => unsubscribeAuth();
  }, []);

  // Listen to Firestore real-time updates when logged in
  useEffect(() => {
    if (!user) return;

    setLoading(true);

    // 1. Listen for Contact Form Submissions
    const qContacts = query(collection(db, 'contacts'), orderBy('createdAt', 'desc'));
    const unsubscribeContacts = onSnapshot(
      qContacts,
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setInquiries(data);
      },
      (error) => {
        console.error("Contacts database access error: ", error);
        setAuthError("Database access denied. Check security rules.");
      }
    );

    // 2. Listen for Comments (Pending & Approved)
    const qComments = query(collection(db, 'comments'), orderBy('createdAt', 'desc'));
    const unsubscribeComments = onSnapshot(
      qComments,
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setComments(data);
        setLoading(false);
      },
      (error) => {
        console.error("Comments database access error: ", error);
        setLoading(false);
      }
    );

    return () => {
      unsubscribeContacts();
      unsubscribeComments();
    };
  }, [user]);

  // --- Comment Moderation Handlers ---
  const handleApproveComment = async (id) => {
    try {
      const commentRef = doc(db, 'comments', id);
      await updateDoc(commentRef, { isApproved: true });
    } catch (err) {
      console.error("Error approving comment: ", err);
      alert("Failed to approve comment.");
    }
  };

  const handleUnapproveComment = async (id) => {
    try {
      const commentRef = doc(db, 'comments', id);
      await updateDoc(commentRef, { isApproved: false });
    } catch (err) {
      console.error("Error revoking approval: ", err);
      alert("Failed to revoke approval.");
    }
  };

  const handleDeleteComment = async (id) => {
    if (!window.confirm("Are you sure you want to delete this comment permanently?")) return;
    try {
      await deleteDoc(doc(db, 'comments', id));
    } catch (err) {
      console.error("Error deleting comment: ", err);
      alert("Failed to delete comment.");
    }
  };

  // Handle Sign In
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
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

  // --- Helper to safely format Firestore timestamps ---
  const formatDate = (timestamp) => {
    if (!timestamp) return 'Just now';
    if (typeof timestamp.toDate === 'function') {
      return timestamp.toDate().toLocaleString();
    }
    return new Date(timestamp).toLocaleString();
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
          <h2>AnsoTech Portal</h2>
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

  // Count pending comments
  const pendingCount = comments.filter(c => !c.isApproved).length;

  if (loading) return <div className="admin-loading">Establishing secure connection...</div>;

  return (
    <div className="admin-dashboard">
      <div className="admin-nav-header">
        <div>
          <h2 className="admin-title">AnsoTech Admin Console</h2>
          <p className="admin-subtitle">
            Pending Comments: <strong style={{ color: pendingCount > 0 ? '#f59e0b' : '#10b981' }}>{pendingCount}</strong> | Total Requests: {inquiries.length}
          </p>
        </div>
        <button className="logout-btn" onClick={handleLogout}>Lock Console</button>
      </div>

      {/* Navigation Tabs */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <button 
          onClick={() => setActiveTab('comments')}
          style={{
            background: activeTab === 'comments' ? '#0284c7' : '#1e293b',
            color: '#fff',
            border: 'none',
            padding: '0.65rem 1.25rem',
            borderRadius: '8px',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          Comment Moderation ({comments.length})
        </button>
        <button 
          onClick={() => setActiveTab('inquiries')}
          style={{
            background: activeTab === 'inquiries' ? '#0284c7' : '#1e293b',
            color: '#fff',
            border: 'none',
            padding: '0.65rem 1.25rem',
            borderRadius: '8px',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          Contact Messages ({inquiries.length})
        </button>
      </div>

      {/* --- TAB 1: COMMENTS MODERATION --- */}
      {activeTab === 'comments' && (
        <div className="inquiries-list">
          {comments.length === 0 ? (
            <p className="no-data">No comments submitted yet.</p>
          ) : (
            comments.map((item) => (
              <div 
                key={item.id} 
                className="inquiry-card"
                style={{
                  borderLeft: item.isApproved ? '4px solid #10b981' : '4px solid #f59e0b'
                }}
              >
                <div className="inquiry-header">
                  <h3>
                    {item.name || 'Anonymous'}{' '}
                    <span 
                      style={{ 
                        fontSize: '0.75rem', 
                        padding: '0.2rem 0.6rem', 
                        borderRadius: '9999px',
                        background: item.isApproved ? 'rgba(16, 185, 129, 0.15)' : 'rgba(245, 158, 11, 0.15)',
                        color: item.isApproved ? '#10b981' : '#f59e0b',
                        marginLeft: '0.5rem'
                      }}
                    >
                      {item.isApproved ? 'Approved & Public' : 'Pending Review'}
                    </span>
                  </h3>
                  <span className="inquiry-date">
                    {formatDate(item.createdAt)}
                  </span>
                </div>

                <div className="inquiry-details" style={{ marginBottom: '1rem' }}>
                  <p className="inquiry-message" style={{ fontSize: '1rem', color: '#f8fafc' }}>
                    "{item.comment}"
                  </p>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  {!item.isApproved ? (
                    <button
                      onClick={() => handleApproveComment(item.id)}
                      style={{
                        background: '#10b981',
                        color: '#ffffff',
                        border: 'none',
                        padding: '0.5rem 1rem',
                        borderRadius: '6px',
                        fontWeight: '600',
                        cursor: 'pointer'
                      }}
                    >
                      ✓ Approve Comment
                    </button>
                  ) : (
                    <button
                      onClick={() => handleUnapproveComment(item.id)}
                      style={{
                        background: '#f59e0b',
                        color: '#ffffff',
                        border: 'none',
                        padding: '0.5rem 1rem',
                        borderRadius: '6px',
                        fontWeight: '600',
                        cursor: 'pointer'
                      }}
                    >
                      Unpublish
                    </button>
                  )}

                  <button
                    onClick={() => handleDeleteComment(item.id)}
                    style={{
                      background: '#ef4444',
                      color: '#ffffff',
                      border: 'none',
                      padding: '0.5rem 1rem',
                      borderRadius: '6px',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* --- TAB 2: INQUIRIES --- */}
      {activeTab === 'inquiries' && (
        <div className="inquiries-list">
          {inquiries.length === 0 ? (
            <p className="no-data">No project requests received yet.</p>
          ) : (
            inquiries.map((item) => (
              <div key={item.id} className="inquiry-card">
                <div className="inquiry-header">
                  <h3>{item.subject || 'No Subject'}</h3>
                  <span className="inquiry-date">
                    {formatDate(item.createdAt)}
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
      )}
    </div>
  );
};

export default AdminDashboard;