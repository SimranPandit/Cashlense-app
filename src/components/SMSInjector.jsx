import React, { useState } from 'react';
import { Send, Sparkles, Cpu, BookOpen, Key, History } from 'lucide-react';

const PRESET_SMS = [
  {
    id: 'p1',
    bank: 'HDFC Bank',
    type: 'Debit',
    amount: '₹1,250',
    merchant: 'Zomato',
    text: 'HDFC Bank Alert: Rs 1,250.00 debited from Acct 5678 to Zomato on 21-06-2026. Ref: UPI-62045612. Avl Bal: Rs 18,460.'
  },
  {
    id: 'p2',
    bank: 'SBI Card',
    type: 'Debit',
    amount: '₹4,820',
    merchant: 'Apple Store',
    text: 'Dear Cardholder, spent Rs.4,820.00 at Apple Store from SBI Card ending 5432 on 20/06/2026. Bal: INR 35,000.'
  },
  {
    id: 'p3',
    bank: 'ICICI Bank',
    type: 'Credit',
    amount: '₹75,000',
    merchant: 'Salary',
    text: 'ICICI Bank: Acct 1092 credited with Salary INR 75,000.00 on 20-06-26. Info: Corp Payroll. Avl Bal: INR 92,400.'
  },
  {
    id: 'p4',
    bank: 'Paytm UPI',
    type: 'Debit',
    amount: '₹240',
    merchant: 'Swiggy',
    text: 'Amt Sent: Rs.248 to Swiggy from ICICI Bank via UPI. Ref: Paytm-9021845.'
  },
  {
    id: 'p5',
    bank: 'Amex Card',
    type: 'Debit',
    amount: '₹550',
    merchant: 'Uber',
    text: 'Amex Alert: Spent Rs.550 at Uber Cabs on Credit Card ending 2004. Limit: Rs.2,40,000.'
  },
  {
    id: 'p6',
    bank: 'HDFC Bank',
    type: 'Debit',
    amount: '₹3,200',
    merchant: 'Zara',
    text: 'HDFC Bank Alert: Rs 3,200.00 debited from Acct 5678 to ZARA on 20-06-2026. Avl Bal: Rs 15,260.'
  }
];

export default function SMSInjector({ onInject, onApiKeyChange, initialApiKey = '' }) {
  const [customText, setCustomText] = useState('');
  const [apiKey, setApiKey] = useState(initialApiKey);
  const [showKeyInput, setShowKeyInput] = useState(false);
  const [history, setHistory] = useState([]);

  const handleInject = (text) => {
    if (!text.trim()) return;
    onInject(text);
    if (!history.includes(text)) {
      setHistory([text, ...history.slice(0, 4)]);
    }
  };

  const handleApiKeySubmit = (e) => {
    e.preventDefault();
    onApiKeyChange(apiKey);
    setShowKeyInput(false);
  };

  return (
    <div className="simulator-panel glass font-body card-shadow" style={{ borderRadius: '24px', margin: '1rem', border: '1px solid var(--border)' }}>
      {/* Title Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ backgroundColor: 'var(--accent)', color: 'white', padding: '6px', borderRadius: '8px' }}>
            <Cpu size={18} />
          </div>
          <div>
            <h2 className="font-display" style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-primary)' }}>SMS Receiver Simulator</h2>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>CashLens — test transactions in real time</p>
          </div>
        </div>

        {/* API Key Configure Button */}
        <button 
          onClick={() => setShowKeyInput(!showKeyInput)}
          style={{
            background: 'none',
            border: 'none',
            color: apiKey ? 'var(--success)' : 'var(--text-secondary)',
            cursor: 'pointer',
            padding: '4px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}
          title="Configure Gemini API Key"
        >
          <Key size={16} />
          {apiKey && <span style={{ fontSize: '0.65rem', fontWeight: '600' }}>Active AI</span>}
        </button>
      </div>

      {/* API Key Modal/Input Form */}
      {showKeyInput && (
        <form onSubmit={handleApiKeySubmit} className="glass" style={{ padding: '12px', borderRadius: '12px', marginBottom: '1rem', border: '1px solid var(--border)' }}>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
            Paste your <strong>Groq API Key</strong> to enable structured transaction analysis using <strong>Llama 3.3 70B</strong>.
          </p>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              type="password"
              placeholder="Gemini API Key..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              style={{
                flex: 1,
                padding: '8px 12px',
                fontSize: '0.75rem',
                borderRadius: '8px',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--bg)',
                color: 'var(--text-primary)'
              }}
            />
            <button
              type="submit"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'white',
                border: 'none',
                padding: '8px 12px',
                borderRadius: '8px',
                fontSize: '0.75rem',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Save
            </button>
          </div>
        </form>
      )}

      {/* Preset Templates */}
      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
          <BookOpen size={14} style={{ color: 'var(--accent)' }} />
          <h3 style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-primary)' }}>Preset Alerts</h3>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          {PRESET_SMS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => handleInject(preset.text)}
              style={{
                textAlign: 'left',
                padding: '10px',
                borderRadius: '12px',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--card)',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent)';
                e.currentTarget.style.backgroundColor = 'var(--glow)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.backgroundColor = 'var(--card)';
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                <span style={{ fontSize: '0.7rem', fontWeight: '600', color: 'var(--text-primary)' }}>{preset.bank}</span>
                <span 
                  style={{ 
                    fontSize: '0.6rem', 
                    fontWeight: '700', 
                    padding: '2px 6px', 
                    borderRadius: '4px',
                    backgroundColor: preset.type === 'Debit' ? 'var(--danger-light)' : 'var(--success-light)',
                    color: 'white',
                    opacity: 0.8
                  }}
                >
                  {preset.type}
                </span>
              </div>
              <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-primary)', margin: '2px 0' }}>{preset.amount}</span>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>to {preset.merchant}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Custom SMS Input */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: '160px', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
          <Sparkles size={14} style={{ color: 'var(--accent)' }} />
          <h3 style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-primary)' }}>Custom Bank Message</h3>
        </div>
        <textarea
          placeholder="Type or paste a bank/UPI transaction SMS alert here. Examples:
- 'Your HDFC Card spent Rs.900 at Uber'
- 'SBI Acct debited with INR 2,500'..."
          value={customText}
          onChange={(e) => setCustomText(e.target.value)}
          style={{
            width: '100%',
            flex: 1,
            padding: '12px',
            borderRadius: '14px',
            border: '1px solid var(--border)',
            backgroundColor: 'var(--card)',
            color: 'var(--text-primary)',
            fontSize: '0.8rem',
            lineHeight: '1.4',
            resize: 'none',
            marginBottom: '8px',
            fontFamily: 'monospace'
          }}
        />
        <button
          onClick={() => {
            handleInject(customText);
            setCustomText('');
          }}
          disabled={!customText.trim()}
          style={{
            backgroundColor: 'var(--accent)',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            padding: '10px 16px',
            fontSize: '0.8rem',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            opacity: customText.trim() ? 1 : 0.5,
            transition: 'all 0.2s ease',
            boxShadow: '0 4px 12px var(--glow)'
          }}
        >
          <Send size={14} />
          Inject Message
        </button>
      </div>

      {/* History Log */}
      {history.length > 0 && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
            <History size={14} style={{ color: 'var(--text-secondary)' }} />
            <h3 style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-secondary)' }}>Recent Simulations</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {history.map((h, idx) => (
              <div 
                key={idx} 
                onClick={() => handleInject(h)}
                style={{
                  fontSize: '0.65rem',
                  padding: '8px 10px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--card)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}
                title="Click to re-inject"
              >
                {h}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
