import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Transfer from '../components/Transfer';
import Settings from '../components/Settings';
import Rewards from '../components/Rewards';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUserCircle,
  faCog,
  faPaperPlane,
//   faHandHoldingUsd,
//   faMobileAlt,
  faHistory,
  faExchangeAlt,
  faSignOutAlt,
  faSpinner,
  faCreditCard,
  faReceipt,
//   faPiggyBank,
  faStar
} from '@fortawesome/free-solid-svg-icons';

const API = 'http://localhost:8081';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [rewards, setRewards] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [view, setView] = useState('dashboard');
  const navigate = useNavigate();

  const getToken = () => localStorage.getItem('token');

  // Wrap fetchData in useCallback to memoize the function
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const headers = { Authorization: `Bearer ${getToken()}` };
      const [userRes, txRes, rewardsRes] = await Promise.all([
        axios.get(`${API}/me`, { headers }),
        axios.get(`${API}/transactions`, { headers }),
        axios.get(`${API}/rewards`, { headers })
      ]);
      setUser(userRes.data);
      setTransactions(txRes.data);
      setRewards(rewardsRes.data);
    } catch (err) {
      console.error('Fetch data error:', err);
      setError('Failed to load dashboard data. Please login again.');
      setTimeout(() => navigate('/'), 2000);
    } finally {
      setLoading(false);
    }
  }, [navigate]); // navigate is a dependency of useCallback

  useEffect(() => {
    // The fetchData function is now stable
    fetchData();
  }, [fetchData]); // The dependency is now correct

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  const mainActions = [
    { label: 'Transfer', icon: faPaperPlane, color: '#6366f1', action: () => setView('transfer') },
    { label: 'Pay Bills', icon: faReceipt, color: '#22c55e', action: () => alert('Bill Payment coming soon!') },
    { label: 'Rewards', icon: faStar, color: '#f59e42', action: () => setView('rewards') }
  ];

  const formatNaira = n => n ? `₦${Number(n).toLocaleString()}` : '₦0';

  const txIcon = tx => {
    if (tx.type === 'internal') return <FontAwesomeIcon icon={faExchangeAlt} />;
    if (tx.type === 'paystack') return <FontAwesomeIcon icon={faCreditCard} />;
    return <FontAwesomeIcon icon={faReceipt} />;
  };

  if (loading) return <div className="full-page-message"><FontAwesomeIcon icon={faSpinner} spin size="2x" /><p>Loading dashboard...</p></div>;
  if (error) return <div className="full-page-message"><div className="error">{error}</div></div>;
  if (!user) return null;

  switch (view) {
    case 'transfer':
      return <Transfer onBack={() => setView('dashboard')} onTransferSuccess={fetchData} />;
    case 'settings':
      return <Settings user={user} onBack={() => setView('dashboard')} onUpdateSuccess={fetchData} />;
    case 'rewards':
      return <Rewards rewards={rewards} onBack={() => setView('dashboard')} onUpdateSuccess={fetchData} />;
    case 'dashboard':
    default:
      return (
        <div className="dashboard-main">
          <div className="dashboard-topbar">
            <div className="profile-pic">
              {user.profilePicture ? (
                <img src={user.profilePicture} alt="Profile" className="user-profile-img" />
              ) : (
                <FontAwesomeIcon icon={faUserCircle} />
              )}
            </div>
            <div className="user-info">
              <div className="user-name">Hi, {user.firstName} {user.lastName}</div>
              <div className="user-account">Acct: <b>{user.accountNumber}</b></div>
            </div>
            <button className="settings-btn" title="Settings" onClick={() => setView('settings')}>
              <FontAwesomeIcon icon={faCog} />
            </button>
          </div>

          <div className="balance-card">
            <div className="balance-label">Wallet Balance</div>
            <div className="balance-amount">{formatNaira(user.balance)}</div>
            <div className="rewards-info">
              <FontAwesomeIcon icon={faStar} /> Rewards: {rewards?.cashbackBalance?.toLocaleString() || 0} pts
            </div>
          </div>

          <div className="main-actions">
            {mainActions.map((a, i) => (
              <button key={i} className="main-action-card" style={{ borderBottom: `3px solid ${a.color}` }} onClick={a.action} title={a.label}>
                <FontAwesomeIcon icon={a.icon} style={{ color: a.color }} />
                <span>{a.label}</span>
              </button>
            ))}
          </div>

          <div className="transactions-section">
            <div className="transactions-header">
              <FontAwesomeIcon icon={faHistory} /> Recent Transactions
            </div>
            <ul className="transactions-list">
              {transactions && transactions.length > 0 ? transactions.slice(0, 5).map(tx => (
                <li key={tx._id} className={`tx-item tx-${tx.status}`}>
                  <div className="tx-icon">{txIcon(tx)}</div>
                  <div className="tx-details">
                    <div className="tx-type">{tx.type === 'internal' ? 'Internal Transfer' : 'External Transfer'}</div>
                    <div className="tx-date">{new Date(tx.createdAt).toLocaleString()}</div>
                  </div>
                  <div className={`tx-amount tx-${tx.status}`}>{tx.status === 'failed' ? '-' : ''}{formatNaira(tx.amount)}</div>
                </li>
              )) : <li>No transactions yet.</li>}
            </ul>
            <button className="see-all-btn" onClick={() => alert('Full transaction history coming soon!')}>See All</button>
          </div>

          <div className="logout-section">
            <button className="logout-btn" onClick={handleLogout}>
              <FontAwesomeIcon icon={faSignOutAlt} /> Logout
            </button>
          </div>
        </div>
      );
  }
};

export default Dashboard;