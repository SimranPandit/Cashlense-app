import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, AlertTriangle, PiggyBank, Calendar, Share2, ArrowRight } from 'lucide-react';

const INSIGHTS = {
  patterns: [
    {
      id: 'pat_1',
      title: 'Weekend Surge',
      metric: '42% Spike',
      description: 'You spend 42% more on Fridays and Saturdays compared to weekdays, primarily on dining out and cabs.',
      icon: <Calendar size={16} />,
      color: 'var(--accent)',
      shareText: 'I spend 42% more on Fridays! ExpenseFlow AI is keeping my weekend surges in check.'
    },
    {
      id: 'pat_2',
      title: 'Food Delivery Habits',
      metric: '₹6,200/mo',
      description: 'Online food delivery contributes a significant chunk of your monthly outflows, averaging 8 orders per week.',
      icon: '🍔',
      color: 'var(--accent)',
      shareText: 'Food delivery contributes ₹6,200/month to my bills, discovered via ExpenseFlow AI!'
    }
  ],
  risks: [
    {
      id: 'risk_1',
      title: 'Subscription Creep',
      metric: '2 Dormant',
      description: 'We detected 2 recurring charges for media platforms you haven\'t visited in 45 days. Potential leak: ₹649/mo.',
      icon: <AlertTriangle size={16} />,
      color: 'var(--danger)',
      shareText: 'Found ₹649/month leaking on dormant subscriptions using ExpenseFlow AI.'
    }
  ],
  opportunities: [
    {
      id: 'opp_1',
      title: 'Deliveries Reduction',
      metric: 'Save ₹12,000/yr',
      description: 'Reducing online ordering by just 15% could translate into ₹1,000 saved monthly or ₹12,000 annually.',
      icon: <PiggyBank size={16} />,
      color: 'var(--success)',
      shareText: 'Saving ₹12,000 annually by cutting food delivery by 15% with ExpenseFlow AI.'
    }
  ]
};

export default function InsightsHub({ onShareInsight }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflowY: 'auto' }} className="no-scrollbar">
      
      {/* 1. Header Display */}
      <div style={{ padding: '1.25rem 1.5rem 0.5rem 1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={18} style={{ color: 'var(--accent)' }} />
          <h2 className="font-display" style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-primary)' }}>
            AI Insights
          </h2>
        </div>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
          Intelligent coaching based on your transaction history
        </p>
      </div>

      {/* 2. Patterns Section */}
      <div style={{ padding: '0.5rem 1.5rem' }}>
        <h3 style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ color: 'var(--accent)' }}>●</span> Spending Patterns
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {INSIGHTS.patterns.map(ins => (
            <motion.div
              key={ins.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '20px',
                padding: '1rem',
                boxShadow: 'var(--shadow)',
                position: 'relative'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ padding: '6px', backgroundColor: 'var(--glow)', color: 'var(--accent)', borderRadius: '8px', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {ins.icon}
                  </div>
                  <h4 style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-primary)' }}>{ins.title}</h4>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--accent)' }}>{ins.metric}</span>
                  <button onClick={() => onShareInsight(ins.shareText)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '4px' }}>
                    <Share2 size={12} />
                  </button>
                </div>
              </div>
              <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>{ins.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 3. Budget Risks Section */}
      <div style={{ padding: '0.75rem 1.5rem' }}>
        <h3 style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ color: 'var(--danger)' }}>●</span> Budget Risks
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {INSIGHTS.risks.map(ins => (
            <motion.div
              key={ins.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '20px',
                padding: '1rem',
                boxShadow: 'var(--shadow)',
                position: 'relative'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ padding: '6px', backgroundColor: 'rgba(251, 113, 133, 0.08)', color: 'var(--danger)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {ins.icon}
                  </div>
                  <h4 style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-primary)' }}>{ins.title}</h4>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--danger)' }}>{ins.metric}</span>
                  <button onClick={() => onShareInsight(ins.shareText)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '4px' }}>
                    <Share2 size={12} />
                  </button>
                </div>
              </div>
              <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>{ins.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 4. Savings Opportunities Section */}
      <div style={{ padding: '0.75rem 1.5rem 2rem 1.5rem' }}>
        <h3 style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ color: 'var(--success)' }}>●</span> Savings Opportunities
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {INSIGHTS.opportunities.map(ins => (
            <motion.div
              key={ins.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '20px',
                padding: '1rem',
                boxShadow: 'var(--shadow)',
                position: 'relative'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ padding: '6px', backgroundColor: 'rgba(74, 222, 128, 0.08)', color: 'var(--success)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {ins.icon}
                  </div>
                  <h4 style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-primary)' }}>{ins.title}</h4>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--success)' }}>{ins.metric}</span>
                  <button onClick={() => onShareInsight(ins.shareText)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '4px' }}>
                    <Share2 size={12} />
                  </button>
                </div>
              </div>
              <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>{ins.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
}
