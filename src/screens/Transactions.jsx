import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, Landmark, CreditCard, X, ChevronDown, ChevronUp } from 'lucide-react';

export default function Transactions({ transactions, onDeleteTransaction }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSource, setSelectedSource] = useState('All');
  const [expandedId, setExpandedId] = useState(null);

  // Constants
  const categories = ['All', 'Food', 'Travel', 'Shopping', 'Entertainment', 'Bills', 'Groceries', 'Income'];
  const sources = ['All', 'UPI', 'Card', 'Bank'];

  // Filter logic
  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.merchant.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || t.category === selectedCategory;
    const matchesSource = selectedSource === 'All' || t.source === selectedSource;
    return matchesSearch && matchesCategory && matchesSource;
  });

  // Grouping logic (Today, Yesterday, This Week)
  const groupTransactions = (list) => {
    const todayStr = new Date().toISOString().split('T')[0];
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    const groups = {
      Today: [],
      Yesterday: [],
      'This Week': []
    };

    list.forEach(t => {
      if (t.date === todayStr) {
        groups.Today.push(t);
      } else if (t.date === yesterdayStr) {
        groups.Yesterday.push(t);
      } else {
        groups['This Week'].push(t);
      }
    });

    return groups;
  };

  const grouped = groupTransactions(filteredTransactions);

  const getSourceIcon = (source) => {
    switch (source) {
      case 'UPI': return '⚡';
      case 'Card': return <CreditCard size={12} />;
      default: return <Landmark size={12} />;
    }
  };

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
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* 1. Header Search Area */}
      <div style={{ padding: '1.25rem 1.5rem 0.5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h2 className="font-display" style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-primary)' }}>
          Timeline
        </h2>

        {/* Search input container */}
        <div style={{ position: 'relative', width: '100%' }}>
          <Search size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input
            type="text"
            placeholder="Search merchants, categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 12px 12px 40px',
              borderRadius: '16px',
              border: '1px solid var(--border)',
              backgroundColor: 'var(--card)',
              color: 'var(--text-primary)',
              fontSize: '0.8rem',
              fontWeight: '500'
            }}
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', border: 'none', background: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* 2. Filters Rows */}
      <div style={{ paddingBottom: '8px', borderBottom: '1px solid var(--border)' }}>
        {/* Category Horizontal Filter */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', padding: '4px 1.5rem 8px 1.5rem' }} className="no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                flexShrink: 0,
                padding: '6px 14px',
                borderRadius: '99px',
                fontSize: '0.7rem',
                fontWeight: '600',
                cursor: 'pointer',
                backgroundColor: selectedCategory === cat ? 'var(--text-primary)' : 'var(--card)',
                color: selectedCategory === cat ? 'var(--bg)' : 'var(--text-secondary)',
                border: '1px solid var(--border)',
                transition: 'all 0.2s'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Source Horizontal Filter */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', padding: '4px 1.5rem' }} className="no-scrollbar">
          {sources.map(src => (
            <button
              key={src}
              onClick={() => setSelectedSource(src)}
              style={{
                flexShrink: 0,
                padding: '4px 10px',
                borderRadius: '8px',
                fontSize: '0.65rem',
                fontWeight: '600',
                cursor: 'pointer',
                backgroundColor: selectedSource === src ? 'var(--accent)' : 'var(--card)',
                color: selectedSource === src ? 'white' : 'var(--text-secondary)',
                border: '1px solid var(--border)',
                transition: 'all 0.2s'
              }}
            >
              {src}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Transaction Lists Groups */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 1.5rem' }} className="no-scrollbar">
        {filteredTransactions.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '80%', gap: '8px' }}>
            <span style={{ fontSize: '2.5rem' }}>🔍</span>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>No matching transactions found.</p>
          </div>
        ) : (
          Object.keys(grouped).map(groupName => {
            const list = grouped[groupName];
            if (list.length === 0) return null;

            return (
              <div key={groupName} style={{ marginBottom: '1.5rem' }}>
                {/* Group Date Header */}
                <h3 style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-secondary)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {groupName}
                </h3>

                {/* Items List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {list.map(tx => {
                    const isExpanded = expandedId === tx.id;
                    return (
                      <motion.div
                        key={tx.id}
                        layout
                        style={{
                          borderRadius: '18px',
                          backgroundColor: 'var(--card)',
                          border: '1px solid var(--border)',
                          overflow: 'hidden',
                          boxShadow: 'var(--shadow)',
                          cursor: 'pointer'
                        }}
                      >
                        {/* Summary Bar */}
                        <div 
                          onClick={() => setExpandedId(isExpanded ? null : tx.id)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            padding: '12px 14px',
                            gap: '12px'
                          }}
                        >
                          <div style={{ width: '38px', height: '38px', borderRadius: '50%', backgroundColor: 'var(--border)', display: 'flex', alignItems: 'center', justifyContext: 'center', fontSize: '1.1rem' }}>
                            {getMerchantEmoji(tx.category)}
                          </div>
                          
                          <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <h4 style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-primary)' }}>{tx.merchant}</h4>
                              <span style={{ fontSize: '0.55rem', fontWeight: '600', color: 'var(--text-secondary)', padding: '1px 4px', backgroundColor: 'var(--border)', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '2px' }}>
                                {getSourceIcon(tx.source)}
                                {tx.source}
                              </span>
                            </div>
                            <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>
                              {tx.category} • {tx.timestamp}
                            </span>
                          </div>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div style={{ textAlign: 'right', fontWeight: '700', fontSize: '0.85rem', color: tx.isDebit ? 'var(--text-primary)' : 'var(--success)' }}>
                              {tx.isDebit ? '-' : '+'}{tx.amount.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })}
                            </div>
                            {isExpanded ? <ChevronUp size={14} style={{ color: 'var(--text-secondary)' }} /> : <ChevronDown size={14} style={{ color: 'var(--text-secondary)' }} />}
                          </div>
                        </div>

                        {/* Collapsible Details */}
                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              style={{
                                borderTop: '1px solid var(--border)',
                                backgroundColor: 'var(--bg)',
                                padding: '12px 14px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '10px'
                              }}
                            >
                              <div>
                                <span style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: '700' }}>Raw Bank SMS Notification</span>
                                <div 
                                  style={{ 
                                    fontFamily: 'monospace', 
                                    fontSize: '0.7rem', 
                                    backgroundColor: 'var(--card)', 
                                    padding: '8px 10px', 
                                    borderRadius: '10px', 
                                    border: '1px solid var(--border)',
                                    color: 'var(--text-secondary)',
                                    lineHeight: '1.4',
                                    whiteSpace: 'pre-wrap',
                                    marginTop: '4px'
                                  }}
                                >
                                  {tx.rawText || 'Local system injection.'}
                                </div>
                              </div>

                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.6rem', color: 'var(--success)', fontWeight: '600' }}>
                                  ✓ Securely parsed & stored locally
                                </span>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onDeleteTransaction(tx.id);
                                  }}
                                  style={{
                                    border: 'none',
                                    background: 'none',
                                    color: 'var(--danger)',
                                    fontSize: '0.65rem',
                                    fontWeight: '700',
                                    cursor: 'pointer'
                                  }}
                                >
                                  Delete transaction
                                </button>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
