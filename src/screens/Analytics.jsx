import React, { useState } from 'react';
import { AreaChart, BarChart, VelocityGauge } from '../components/Charts';
import { Landmark, TrendingUp, TrendingDown, ArrowUpRight, Percent } from 'lucide-react';

export default function Analytics({ transactions }) {
  const [period, setPeriod] = useState('Month');

  // Generate spending trend data points based on dataset
  const getTrendData = () => {
    switch (period) {
      case 'Day': return [300, 150, 480, 240, 1250];
      case 'Week': return [2400, 1850, 3100, 4820];
      default: return [12000, 14500, 9800, 18460];
    }
  };

  const trendData = getTrendData();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflowY: 'auto' }} className="no-scrollbar">
      
      {/* 1. Header Toolbar */}
      <div style={{ padding: '1.25rem 1.5rem 0.5rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 className="font-display" style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-primary)' }}>
          Analytics
        </h2>
        {/* Day/Week/Month Toggle */}
        <div style={{ display: 'flex', gap: '4px', backgroundColor: 'var(--card)', border: '1px solid var(--border)', borderRadius: '10px', padding: '3px' }}>
          {['Day', 'Week', 'Month'].map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              style={{
                background: p === period ? 'var(--text-primary)' : 'none',
                color: p === period ? 'var(--bg)' : 'var(--text-secondary)',
                border: 'none',
                padding: '4px 10px',
                borderRadius: '6px',
                fontSize: '0.65rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Primary Area Chart Card */}
      <div style={{ padding: '0.5rem 1.25rem' }}>
        <div 
          style={{
            backgroundColor: 'var(--card)',
            border: '1px solid var(--border)',
            borderRadius: '24px',
            padding: '1.25rem',
            boxShadow: 'var(--shadow)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <div>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Spending Volume ({period})</span>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '2px' }}>
                ₹{trendData[trendData.length - 1].toLocaleString()}
              </h3>
            </div>
            <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <span style={{ fontSize: '0.55rem', color: 'var(--success)', fontWeight: '600', padding: '2px 6px', backgroundColor: 'rgba(22, 163, 74, 0.08)', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '2px' }}>
                <TrendingDown size={10} /> -12%
              </span>
              <span style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', marginTop: '4px' }}>vs last {period.toLowerCase()}</span>
            </div>
          </div>
          
          <AreaChart data={trendData} height={140} />
        </div>
      </div>

      {/* 3. Inflow vs Outflow */}
      <div style={{ padding: '0.5rem 1.25rem' }}>
        <div 
          style={{
            backgroundColor: 'var(--card)',
            border: '1px solid var(--border)',
            borderRadius: '24px',
            padding: '1.25rem',
            boxShadow: 'var(--shadow)'
          }}
        >
          <h3 style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px' }}>Cash Flow Dynamics</h3>
          <BarChart income={75000} expenses={18460} />
        </div>
      </div>

      {/* 4. Double Card Layout: Velocity Gauge and Savings Projection */}
      <div style={{ padding: '0.5rem 1.25rem 2rem 1.25rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        
        {/* Spending Velocity */}
        <div 
          style={{
            backgroundColor: 'var(--card)',
            border: '1px solid var(--border)',
            borderRadius: '20px',
            padding: '1rem',
            boxShadow: 'var(--shadow)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}
        >
          <span style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--text-primary)', width: '100%' }}>Velocity Vector</span>
          <span style={{ fontSize: '0.55rem', color: 'var(--text-secondary)', width: '100%', marginTop: '2px' }}>Rate of current spending</span>
          <VelocityGauge speedValue={65} />
        </div>

        {/* Savings Projection */}
        <div 
          style={{
            backgroundColor: 'var(--card)',
            border: '1px solid var(--border)',
            borderRadius: '20px',
            padding: '1rem',
            boxShadow: 'var(--shadow)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}
        >
          <div>
            <span style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--text-primary)' }}>Savings Estimate</span>
            <span style={{ fontSize: '0.55rem', color: 'var(--text-secondary)', display: 'block', marginTop: '2px' }}>Projected monthly net</span>
          </div>

          <div style={{ margin: '10px 0' }}>
            <h4 className="font-display" style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--success)' }}>₹56,540</h4>
            <span style={{ fontSize: '0.55rem', color: 'var(--text-secondary)' }}>On track to hit +14% targets</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px', backgroundColor: 'rgba(74, 222, 128, 0.05)', border: '1px dashed rgba(74, 222, 128, 0.2)', borderRadius: '8px' }}>
            <Percent size={12} style={{ color: 'var(--success)' }} />
            <span style={{ fontSize: '0.55rem', color: 'var(--success)', fontWeight: '600' }}>Save ₹4,000 extra</span>
          </div>
        </div>

      </div>

    </div>
  );
}
