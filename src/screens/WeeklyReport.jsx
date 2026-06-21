import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Share2, Award, ArrowUpRight, Calendar, ShoppingBag, Landmark } from 'lucide-react';

export default function WeeklyReport({ transactions, onClose, onShareInsight }) {
  
  // Calculate dynamic weekly report details based on transactions database
  const getWeeklyStats = () => {
    let totalSpent = 0;
    let maxExpense = 0;
    let biggestCategory = 'Groceries';
    let biggestMerchant = 'Merchant';
    const dayCounts = {};
    const categoryTotals = {};
    const merchantTotals = {};

    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    transactions.forEach(t => {
      if (t.isDebit) {
        totalSpent += t.amount;

        // Peak day calculation
        const dateObj = new Date(t.date);
        const dayName = daysOfWeek[dateObj.getDay()];
        dayCounts[dayName] = (dayCounts[dayName] || 0) + t.amount;

        // Categories totals
        categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
        
        // Merchant totals
        merchantTotals[t.merchant] = (merchantTotals[t.merchant] || 0) + t.amount;

        // Max single expense
        if (t.amount > maxExpense) {
          maxExpense = t.amount;
          biggestMerchant = t.merchant;
        }
      }
    });

    // Find peak day
    let peakDay = 'Friday';
    let maxDayAmt = 0;
    Object.keys(dayCounts).forEach(day => {
      if (dayCounts[day] > maxDayAmt) {
        maxDayAmt = dayCounts[day];
        peakDay = day;
      }
    });

    // Find biggest category
    let maxCatAmt = 0;
    Object.keys(categoryTotals).forEach(cat => {
      if (categoryTotals[cat] > maxCatAmt) {
        maxCatAmt = categoryTotals[cat];
        biggestCategory = cat;
      }
    });

    const averageDaily = Math.round(totalSpent / 7);
    const savingsEstimate = Math.round(75000 / 4 - totalSpent); // Mock salary 75k/mo divided by 4 weeks

    return {
      totalSpent,
      peakDay,
      biggestCategory,
      biggestMerchant,
      averageDaily,
      savingsEstimate: Math.max(savingsEstimate, 0)
    };
  };

  const stats = getWeeklyStats();

  const handleShare = () => {
    const text = `Weekly summary: spent ₹${stats.totalSpent.toLocaleString()} this week (Avg. ₹${stats.averageDaily}/day). Biggest category: ${stats.biggestCategory}. Saved an estimated ₹${stats.savingsEstimate}! Tracked via ExpenseFlow AI.`;
    onShareInsight(text);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflowY: 'auto' }} className="no-scrollbar bg-gradient-premium">
      
      {/* Top Header Controls */}
      <div style={{ padding: '1.25rem 1.5rem 0.5rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '0.8rem',
            fontWeight: '600'
          }}
        >
          <ChevronLeft size={16} />
          Dashboard
        </button>
        <h3 style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Weekly Recap
        </h3>
        <button onClick={handleShare} style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer' }}>
          <Share2 size={16} />
        </button>
      </div>

      {/* Main Recap Card Container */}
      <div style={{ padding: '1rem 1.5rem 2rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', flex: 1 }}>
        
        {/* Receipt Styled Header Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            backgroundColor: 'var(--card)',
            border: '1px solid var(--border)',
            borderRadius: '28px',
            padding: '2rem 1.5rem',
            textAlign: 'center',
            backgroundImage: 'radial-gradient(circle at center bottom, var(--glow), transparent 70%)',
            boxShadow: 'var(--shadow)',
            position: 'relative'
          }}
        >
          <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Total Outflow
          </span>
          <h1 className="font-display" style={{ fontSize: '2.8rem', fontWeight: '800', color: 'var(--text-primary)', margin: '6px 0' }}>
            ₹{stats.totalSpent.toLocaleString()}
          </h1>
          <span style={{ fontSize: '0.7rem', color: 'var(--success)', fontWeight: '600', backgroundColor: 'rgba(22, 163, 74, 0.08)', padding: '4px 10px', borderRadius: '6px' }}>
            ✓ 14% Under Weekly Budget
          </span>

          <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '1.8rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
            <div>
              <span style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Daily Average</span>
              <div style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '2px' }}>₹{stats.averageDaily.toLocaleString()}</div>
            </div>
            <div>
              <span style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Savings Estimate</span>
              <div style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--success)', marginTop: '2px' }}>₹{stats.savingsEstimate.toLocaleString()}</div>
            </div>
          </div>
        </motion.div>

        {/* Detailed Insights Rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          
          {/* Peak Spending Day */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 14px', borderRadius: '16px', backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
          >
            <div style={{ padding: '8px', backgroundColor: 'var(--glow)', color: 'var(--accent)', borderRadius: '10px' }}>
              <Calendar size={16} />
            </div>
            <div style={{ flex: 1 }}>
              <span style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Most Active Day</span>
              <h4 style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '2px' }}>{stats.peakDay}</h4>
            </div>
            <div style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-secondary)' }}>
              Weekend surge detected
            </div>
          </motion.div>

          {/* Biggest Category */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 14px', borderRadius: '16px', backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
          >
            <div style={{ padding: '8px', backgroundColor: 'var(--glow)', color: 'var(--accent)', borderRadius: '10px' }}>
              <ShoppingBag size={16} />
            </div>
            <div style={{ flex: 1 }}>
              <span style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Biggest Expense Category</span>
              <h4 style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '2px' }}>{stats.biggestCategory}</h4>
            </div>
            <div style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-primary)' }}>
              {stats.biggestMerchant}
            </div>
          </motion.div>

          {/* Savings Coach recommendation */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 14px', borderRadius: '16px', backgroundColor: 'rgba(22,163,74,0.04)', border: '1px dashed var(--success)' }}
          >
            <div style={{ padding: '8px', backgroundColor: 'rgba(22,163,74,0.08)', color: 'var(--success)', borderRadius: '10px', fontSize: '1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              🏆
            </div>
            <div style={{ flex: 1 }}>
              <h4 style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--success)' }}>Coach's Verdict</h4>
              <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginTop: '2px', lineHeight: '1.4' }}>
                "Outstanding financial discipline this week. Your savings rate is 18% higher than projected. You can comfortably add ₹3,000 to investments."
              </p>
            </div>
          </motion.div>

        </div>

        {/* Share Button Recaps */}
        <button
          onClick={handleShare}
          style={{
            backgroundColor: 'var(--text-primary)',
            color: 'var(--bg)',
            border: 'none',
            borderRadius: '16px',
            padding: '14px 20px',
            fontSize: '0.8rem',
            fontWeight: '700',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            marginTop: 'auto',
            boxShadow: 'var(--shadow)'
          }}
        >
          <Share2 size={14} />
          Share Weekly Recap Card
        </button>

      </div>

    </div>
  );
}
