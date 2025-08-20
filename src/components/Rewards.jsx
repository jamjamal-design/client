import React, { useState } from 'react';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faStar, faGift, faCheckCircle, faTimesCircle, faSpinner, faTicketAlt } from '@fortawesome/free-solid-svg-icons';

const API = 'http://localhost:8081';

const Rewards = ({ rewards, onBack, onUpdateSuccess }) => {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);

    const getToken = () => localStorage.getItem('token');

    const handleUseVoucher = async (code) => {
        setLoading(true);
        setMessage('');
        try {
            const headers = { Authorization: `Bearer ${getToken()}` };
            await axios.post(`${API}/rewards/use-voucher`, { code }, { headers });
            setMessage('Voucher used successfully!');
            setIsSuccess(true);
            onUpdateSuccess(); // Refresh rewards data
        } catch (err) {
            setMessage(err.response?.data?.message || 'Failed to use voucher.');
            setIsSuccess(false);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="rewards-container">
            <div className="header">
                <button onClick={onBack} className="back-btn"><FontAwesomeIcon icon={faArrowLeft} /></button>
                <h3><FontAwesomeIcon icon={faStar} /> My Rewards</h3>
            </div>

            <div className="rewards-card">
                <div className="rewards-balance">
                    <div className="label">Cashback Balance</div>
                    <div className="amount">{rewards?.cashbackBalance?.toLocaleString() || 0} pts</div>
                </div>
            </div>

            <div className="rewards-section">
                <h4><FontAwesomeIcon icon={faGift} /> Available Vouchers</h4>
                <ul className="vouchers-list">
                    {rewards?.vouchers?.length > 0 ? rewards.vouchers.map(voucher => (
                        <li key={voucher.code} className="voucher-item">
                            <div className="voucher-details">
                                <div className="voucher-code"><FontAwesomeIcon icon={faTicketAlt} /> {voucher.code}</div>
                                <div className="voucher-description">{voucher.description}</div>
                            </div>
                            <button
                                onClick={() => handleUseVoucher(voucher.code)}
                                disabled={voucher.used || loading}
                                className="use-voucher-btn"
                            >
                                {voucher.used ? 'Used' : 'Use'}
                            </button>
                        </li>
                    )) : <li>No vouchers available.</li>}
                </ul>
            </div>

            {message && (
                <div className={`message-box ${isSuccess ? 'success' : 'error'}`}>
                    <FontAwesomeIcon icon={isSuccess ? faCheckCircle : faTimesCircle} /> {message}
                </div>
            )}

            <style>{`
                .rewards-container { padding: 1.5rem 1rem; background: #fff; border-radius: 12px; margin-top: 1.5rem; }
                .rewards-container .header { display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem; }
                .rewards-container .header h3 { margin: 0; font-size: 1.5rem; }
                .rewards-card { background: linear-gradient(90deg, #f59e42 0%, #f9c784 100%); color: #fff; border-radius: 12px; padding: 1.5rem; text-align: center; box-shadow: 0 4px 12px rgba(245, 158, 66, 0.3); }
                .rewards-balance .label { font-size: 1rem; opacity: 0.9; }
                .rewards-balance .amount { font-size: 2.5rem; font-weight: 700; }
                .rewards-section { margin-top: 2rem; }
                .rewards-section h4 { border-bottom: 2px solid #e2e8f0; padding-bottom: 0.5rem; margin-bottom: 1.5rem; color: #f59e42; }
                .vouchers-list { list-style: none; padding: 0; }
                .voucher-item { display: flex; justify-content: space-between; align-items: center; padding: 1rem; border: 1px solid #e2e8e9; border-radius: 8px; margin-bottom: 1rem; }
                .voucher-details .voucher-code { font-weight: 600; color: #6366f1; }
                .voucher-details .voucher-description { font-size: 0.9rem; color: #64748b; }
                .use-voucher-btn { padding: 0.5rem 1rem; background: #6366f1; color: #fff; border: none; border-radius: 6px; font-weight: 600; cursor: pointer; }
                .use-voucher-btn:disabled { background: #cbd5e0; cursor: not-allowed; }
                .message-box { padding: 1rem; border-radius: 8px; margin-top: 1rem; font-weight: 600; text-align: center; }
                .message-box.success { background-color: #d1f7e0; color: #22c55e; }
                .message-box.error { background-color: #ffcccc; color: #ef4444; }
            `}</style>
        </div>
    );
};

export default Rewards;