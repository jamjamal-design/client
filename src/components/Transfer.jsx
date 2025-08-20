import React, { useState } from 'react';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faPaperPlane, faUniversity, faIdCard, faCheckCircle, faTimesCircle, faSpinner } from '@fortawesome/free-solid-svg-icons';

const API = 'http://localhost:8081';

const Transfer = ({ onBack, onTransferSuccess }) => {
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [transferType, setTransferType] = useState('internal');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const getToken = () => localStorage.getItem('token');

  const handleTransfer = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const headers = { Authorization: `Bearer ${getToken()}` };
      let response;

      if (transferType === 'internal') {
        response = await axios.post(
          `${API}/internal-transfer`,
          { recipientAccountNumber: recipient, amount: parseFloat(amount) },
          { headers }
        );
      } else {
        // Paystack transfer
        response = await axios.post(
          `${API}/api/paystack/transfer`,
          {
            recipient_code: 'REC_xxxx', // Placeholder for a real recipient code
            amount: parseFloat(amount) * 100, // Convert to kobo
            recipientAccountNumber: recipient,
            recipientName: 'External Recipient'
          },
          { headers }
        );
      }

      setMessage(response.data.message);
      setIsSuccess(true);
      setAmount('');
      setRecipient('');
      onTransferSuccess();
    } catch (err) {
      console.error('Transfer error:', err);
      setMessage(err.response?.data?.message || 'Transfer failed. Please try again.');
      setIsSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="transfer-container">
      <div className="header">
        <button onClick={onBack} className="back-btn"><FontAwesomeIcon icon={faArrowLeft} /></button>
        <h3><FontAwesomeIcon icon={faPaperPlane} /> New Transfer</h3>
      </div>
      
      <form onSubmit={handleTransfer} className="transfer-form">
        <div className="form-group">
          <label>Transfer Type</label>
          <div className="transfer-type-selector">
            <button
              type="button"
              className={transferType === 'internal' ? 'active' : ''}
              onClick={() => setTransferType('internal')}
            >
              Internal
            </button>
            <button
              type="button"
              className={transferType === 'paystack' ? 'active' : ''}
              onClick={() => setTransferType('paystack')}
            >
              External
            </button>
          </div>
        </div>

        <div className="form-group">
          <label>Recipient Account Number</label>
          <div className="input-with-icon">
            <FontAwesomeIcon icon={faUniversity} />
            <input
              type="text"
              placeholder="e.g. 1234567890"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>Amount (₦)</label>
          <div className="input-with-icon">
            <FontAwesomeIcon icon={faIdCard} />
            <input
              type="number"
              placeholder="e.g. 50000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>
        </div>

        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? (
            <>
              <FontAwesomeIcon icon={faSpinner} spin /> Sending...
            </>
          ) : (
            <>
              <FontAwesomeIcon icon={faPaperPlane} /> Send Money
            </>
          )}
        </button>
      </form>

      {message && (
        <div className={`transfer-message ${isSuccess ? 'success' : 'error'}`}>
          <FontAwesomeIcon icon={isSuccess ? faCheckCircle : faTimesCircle} /> {message}
        </div>
      )}
      
      <style>{`
        .transfer-container { padding: 1.5rem 1rem; background: #fff; border-radius: 12px; margin-top: 1.5rem; }
        .transfer-container .header { display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem; }
        .transfer-container .header h3 { margin: 0; font-size: 1.5rem; }
        .back-btn { background: none; border: none; font-size: 1.5rem; color: #6366f1; cursor: pointer; }
        .transfer-form .form-group { margin-bottom: 1.5rem; }
        .transfer-form label { display: block; margin-bottom: 0.5rem; font-weight: 600; color: #4a5568; }
        .transfer-type-selector { display: flex; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; }
        .transfer-type-selector button { flex: 1; padding: 0.8rem; border: none; background-color: #f7fafc; color: #4a5568; font-weight: 600; cursor: pointer; transition: background 0.2s; }
        .transfer-type-selector button.active { background-color: #6366f1; color: #fff; }
        .input-with-icon { position: relative; }
        .input-with-icon input { width: 100%; padding: 0.8rem 0.8rem 0.8rem 2.5rem; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 1rem; }
        .input-with-icon svg { position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); color: #a0aec0; }
        .submit-btn { width: 100%; padding: 1rem; background: #6366f1; color: #fff; border: none; border-radius: 8px; font-size: 1.1rem; font-weight: 600; cursor: pointer; transition: background 0.2s; }
        .submit-btn:disabled { background: #cbd5e0; cursor: not-allowed; }
        .transfer-message { padding: 1rem; border-radius: 8px; margin-top: 1rem; font-weight: 600; display: flex; align-items: center; gap: 0.5rem; }
        .transfer-message.success { background-color: #d1f7e0; color: #22c55e; }
        .transfer-message.error { background-color: #ffcccc; color: #ef4444; }
      `}</style>
    </div>
  );
};

export default Transfer;