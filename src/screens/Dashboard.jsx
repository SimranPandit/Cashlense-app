import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Share2, Sparkles, TrendingDown, ArrowUpRight, ArrowDownLeft, Landmark, CreditCard, ChevronRight } from 'lucide-react';
import { CircularProgress } from '../components/Charts';

// Simple hook/component for rolling numbers
function CountUp({ value, duration = 1000 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(value);
    if (start === end) return;

    const totalMiliseconds = duration;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 20);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / 40); // Increment chunk size
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value, duration]);

  return <span>₹{count.toLocaleString()}</span>;
}

export default function Dashboard({ transactions, onNavigate, onShareInsight }) {
  const [healthScore, setHealthScore] = useState(0);

  useEffect(() => {
    // Animate score on load
    const timer = setTimeout(() => setHealthScore(82), 300);
    return () => clearTimeout(timer);
  }, []);

  // Compute stats based on actual transactions list
  const getTotals = () => {
    let today = 0;
    let week = 0;
    let month = 0;
    
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    
    // Week calculations
    const startOfWeek = new Date();
    startOfWeek.setDate(now.getDate() - now.getDay());
    
    transactions.forEach(t => {
      if (t.isDebit) {
        if (t.date === todayStr) today += t.amount;
        
        const tDate = new Date(t.date);
        if (tDate >= startOfWeek) week += t.amount;
        
        month += t.amount; // Total matches the current dataset for simplicity
      }
    });

    return { today, week, month };
  };

  const { today, week, month } = getTotals();

  // Get source icon
  const getSourceIcon = (source) => {
    switch (source) {
      case 'UPI': return '⚡';
      case 'Card': return <CreditCard size={12} />;
      default: return <Landmark size={12} />;
    }
  };

  // Get merchant avatar/emoji
  const getMerchantEmoji = (category) => {
    switch (category) {
      case 'Food': return '🍔';
      case 'Travel': return '🚗';
      case 'Shopping': return '🛍️';
      case 'Entertainment': return '🎬';
      case 'Bills': return '📱';
      case 'Income': return '💰';
      default: return '🛒';
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflowY: 'auto' }} className="no-scrollbar">
      
      {/* 1. Header & Greeting */}
      <div style={{ padding: '1.25rem 1.5rem 0.5rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Good Evening
          </span>
          <h2 className="font-display" style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--text-primary)', marginTop: '2px' }}>
            Simran
          </h2>
        </div>
        <div style={{ position: 'relative' }}>
          <div 
            onClick={() => onNavigate('insights')}
            style={{
              backgroundColor: 'var(--glow)',
              color: 'var(--accent)',
              padding: '8px',
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid var(--border)'
            }}
          >
            <Sparkles size={16} />
          </div>
          {/* Unread AI notifications badge */}
          <div style={{ position: 'absolute', top: '-2px', right: '-2px', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--danger)' }} />
        </div>
      </div>

      {/* 2. Spending Hero Card */}
      <div style={{ padding: '0.5rem 1.25rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass card-shadow"
          style={{
            borderRadius: '24px',
            padding: '1.5rem',
            backgroundImage: 'radial-gradient(circle at 100% 0%, var(--glow), transparent 60%)',
            border: '1px solid var(--glass-border)'
          }}
        >
          {/* Main Month Total */}
          <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Spent This Month
          </span>
          <div className="font-display" style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--text-primary)', margin: '4px 0 1rem 0', display: 'flex', alignItems: 'baseline' }}>
            <CountUp value={month} />
            <span style={{ fontSize: '1rem', color: 'var(--success)', fontWeight: '600', marginLeft: '10px', display: 'flex', alignItems: 'center', gap: '2px' }}>
              <TrendingDown size={14} /> -12%
            </span>
          </div>

          <div style={{ width: '100%', height: '1px', backgroundColor: 'var(--border)', margin: '12px 0' }} />

          {/* Sub Totals (Today & Week) */}
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Spent Today</span>
              <div style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '2px' }}>
                <CountUp value={today} />
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Spent This Week</span>
              <div style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '2px' }}>
                <CountUp value={week} />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 3. Financial Health Score Ring */}
      <div style={{ padding: '0.5rem 1.25rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          style={{
            backgroundColor: 'var(--card)',
            border: '1px solid var(--border)',
            borderRadius: '24px',
            padding: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            boxShadow: 'var(--shadow)'
          }}
        >
          <CircularProgress score={healthScore} size={88} strokeWidth={7} />
          <div style={{ flex: 1 }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-primary)' }}>Financial Health Score</h4>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: '1.4' }}>
              "You're spending 12% less than last month. Outstanding self-control on entertainment."
            </p>
          </div>
        </motion.div>
      </div>

      {/* 4. AI Insights Hub (Horizontal scroll) */}
      <div style={{ padding: '0.75rem 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 1.5rem', marginBottom: '8px' }}>
          <h3 style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-primary)' }}>AI Insights</h3>
          <button 
            onClick={() => onNavigate('insights')}
            style={{ background: 'none', border: 'none', color: 'var(--accent)', fontSize: '0.75rem', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          >
            See All <ChevronRight size={14} />
          </button>
        </div>

        {/* Swipeable Horizontal Cards */}
        <div 
          style={{
            display: 'flex',
            gap: '12px',
            padding: '0 1.5rem',
            overflowX: 'auto',
            scrollSnapType: 'x mandatory'
          }}
          className="no-scrollbar"
        >
          {[
            { id: 'i1', icon: '📈', title: 'Weekend Spike', body: 'You spent most on weekends.', shareText: 'I spent most on weekends! ExpenseFlow AI identified my spending spike.' },
            { id: 'i2', icon: '🍔', title: 'Food Delivery', body: 'Food expenses increased by 18%.', shareText: 'My food expenses increased by 18% this month, says ExpenseFlow AI.' },
            { id: 'i3', icon: '🎯', title: 'Savings Goal', body: 'On track to save ₹4,000 this month.', shareText: "On track to save ₹4,000 this month! Tracked silently by ExpenseFlow AI." }
          ].map((insight) => (
            <div
              key={insight.id}
              style={{
                flexShrink: 0,
                width: '200px',
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '20px',
                padding: '12px 14px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '110px',
                scrollSnapAlign: 'start',
                position: 'relative'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                <span style={{ fontSize: '1.2rem' }}>{insight.icon}</span>
                <button
                  onClick={() => onShareInsight(insight.shareText)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-secondary)',
                    cursor: 'pointer',
                    padding: '2px'
                  }}
                  title="Share Insight"
                >
                  <Share2 size={12} />
                </button>
              </div>
              <div>
                <h4 style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-primary)' }}>{insight.title}</h4>
                <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginTop: '2px', lineHeight: '1.3' }}>{insight.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Recent Transactions */}
      <div style={{ padding: '0.5rem 1.5rem 2rem 1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <h3 style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-primary)' }}>Recent Activity</h3>
          <button 
            onClick={() => onNavigate('transactions')}
            style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '0.75rem', fontWeight: '600', cursor: 'pointer' }}
          >
            History
          </button>
        </div>

        {/* Transactions List */}
        {transactions.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, padding: '2rem 0' }}>
            <span style={{ fontSize: '2.5rem', marginBottom: '8px' }}>🍃</span>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>No transactions tracked yet.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {transactions.slice(0, 5).map((tx) => (
              <motion.div
                key={tx.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '10px 12px',
                  borderRadius: '16px',
                  backgroundColor: 'var(--card)',
                  border: '1px solid var(--border)',
                  gap: '12px'
                }}
              >
                {/* Category Avatar */}
                <div 
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    backgroundColor: tx.isDebit ? 'var(--border)' : 'var(--glow)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.1rem'
                  }}
                >
                  {getMerchantEmoji(tx.category)}
                </div>

                {/* Info Column */}
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <h4 style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-primary)' }}>{tx.merchant}</h4>
                    <span 
                      style={{
                        fontSize: '0.55rem',
                        fontWeight: '600',
                        color: 'var(--text-secondary)',
                        padding: '1px 4px',
                        backgroundColor: 'var(--border)',
                        borderRadius: '4px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '2px'
                      }}
                    >
                      {getSourceIcon(tx.source)}
                      {tx.source}
                    </span>
                  </div>
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>
                    {tx.category} • {tx.timestamp}
                  </span>
                </div>

                {/* Amount */}
                <div style={{ textAlign: 'right', fontWeight: '700', fontSize: '0.85rem', color: tx.isDebit ? 'var(--text-primary)' : 'var(--success)' }}>
                  {tx.isDebit ? '-' : '+'}{tx.amount.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
