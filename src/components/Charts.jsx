import React, { useEffect, useState } from 'react';

// Helper to calculate smooth bezier curve points
const getBezierPath = (points, width, height) => {
  if (points.length === 0) return '';
  const maxY = Math.max(...points, 1);
  const padding = 20;
  
  const coords = points.map((val, idx) => {
    const x = padding + (idx / (points.length - 1)) * (width - padding * 2);
    const y = height - padding - (val / maxY) * (height - padding * 2);
    return { x, y };
  });

  let d = `M ${coords[0].x} ${coords[0].y}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const curr = coords[i];
    const next = coords[i + 1];
    const cpX1 = curr.x + (next.x - curr.x) / 3;
    const cpY1 = curr.y;
    const cpX2 = curr.x + 2 * (next.x - curr.x) / 3;
    const cpY2 = next.y;
    d += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${next.x} ${next.y}`;
  }
  return { path: d, coords };
};

// 1. Spending Trend Chart (Bezier area curve)
export const AreaChart = ({ data = [120, 450, 230, 950, 480, 1250], width = 300, height = 150 }) => {
  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() => {
    setAnimatedProgress(0);
    const timer = setTimeout(() => setAnimatedProgress(1), 100);
    return () => clearTimeout(timer);
  }, [data]);

  const { path, coords } = getBezierPath(data, width, height);
  if (!path) return null;

  // Build the closed path for the gradient fill
  const padding = 20;
  const fillPath = `${path} L ${coords[coords.length - 1].x} ${height - padding} L ${coords[0].x} ${height - padding} Z`;

  return (
    <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} style={{ overflow: 'visible' }}>
      <defs>
        <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.25" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.0" />
        </linearGradient>
      </defs>
      
      {/* Grid lines */}
      <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="var(--border)" strokeWidth="1" strokeDasharray="3,3" />
      <line x1={padding} y1={height / 2} x2={width - padding} y2={height / 2} stroke="var(--border)" strokeWidth="0.5" strokeDasharray="3,3" />
      <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="var(--border)" strokeWidth="0.5" strokeDasharray="3,3" />

      {/* Area under curve */}
      <path
        d={fillPath}
        fill="url(#chartGradient)"
        style={{
          transform: `scaleY(${animatedProgress})`,
          transformOrigin: `bottom`,
          transition: 'transform 1s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      />

      {/* Main trend line */}
      <path
        d={path}
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: 1000,
          strokeDashoffset: 1000 * (1 - animatedProgress),
          transition: 'stroke-dashoffset 1.2s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      />

      {/* Glowing indicators on vertices */}
      {animatedProgress === 1 && coords.map((c, idx) => (
        <g key={idx} className="cursor-pointer">
          <circle cx={c.x} cy={c.y} r="6" fill="var(--bg)" stroke="var(--accent)" strokeWidth="2.5" />
          {idx === coords.length - 1 && (
            <circle cx={c.x} cy={c.y} r="12" fill="var(--accent)" opacity="0.15" className="animate-ping" />
          )}
        </g>
      ))}
    </svg>
  );
};

// 2. Income vs Expenses Double Bar Chart
export const BarChart = ({ income = 45000, expenses = 18460 }) => {
  const [scale, setScale] = useState(0);

  useEffect(() => {
    setScale(0);
    const timer = setTimeout(() => setScale(1), 100);
    return () => clearTimeout(timer);
  }, [income, expenses]);

  const maxVal = Math.max(income, expenses, 1);
  const incHeight = (income / maxVal) * 100;
  const expHeight = (expenses / maxVal) * 100;

  return (
    <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end', height: '140px', padding: '10px 20px', borderBottom: '1px solid var(--border)' }}>
      {/* Income Column */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
        <div 
          style={{
            width: '28px',
            height: `${scale * incHeight}px`,
            background: 'linear-gradient(to top, var(--success), rgba(74, 222, 128, 0.4))',
            borderRadius: '12px',
            transition: 'height 1s cubic-bezier(0.16, 1, 0.3, 1)',
            boxShadow: '0 4px 12px rgba(74, 222, 128, 0.15)'
          }}
        />
        <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '8px', fontWeight: '500' }}>Inflow</span>
        <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--success)' }}>₹{income.toLocaleString()}</span>
      </div>

      {/* Expenses Column */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
        <div 
          style={{
            width: '28px',
            height: `${scale * expHeight}px`,
            background: 'linear-gradient(to top, var(--danger), rgba(251, 113, 133, 0.4))',
            borderRadius: '12px',
            transition: 'height 1s cubic-bezier(0.16, 1, 0.3, 1)',
            boxShadow: '0 4px 12px rgba(251, 113, 133, 0.15)'
          }}
        />
        <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '8px', fontWeight: '500' }}>Outflow</span>
        <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--danger)' }}>₹{expenses.toLocaleString()}</span>
      </div>
    </div>
  );
};

// 3. Circular Progress Ring (Financial Health Score)
export const CircularProgress = ({ score = 82, size = 110, strokeWidth = 8 }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const [offset, setOffset] = useState(circumference);

  useEffect(() => {
    const progressOffset = circumference - (score / 100) * circumference;
    const timer = setTimeout(() => setOffset(progressOffset), 100);
    return () => clearTimeout(timer);
  }, [score, circumference]);

  return (
    <div style={{ position: 'relative', width: size, height: size, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <svg className="circular-progress" width={size} height={size}>
        {/* Track Ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="var(--border)"
          strokeWidth={strokeWidth}
          style={{ opacity: 0.5 }}
        />
        {/* Active Ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="var(--accent)"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{
            transition: 'stroke-dashoffset 1.5s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
      </svg>
      {/* Inner Score Label */}
      <div style={{ position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: '700', color: 'var(--text-primary)', lineHeight: '1' }}>{score}</span>
        <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '2px' }}>Score</span>
      </div>
    </div>
  );
};

// 4. Spending Velocity Gauge (Gauge Needle style)
export const VelocityGauge = ({ speedValue = 65 }) => {
  const [rotation, setRotation] = useState(-90);

  useEffect(() => {
    // Math: speedValue is 0-100, maps to needle rotation from -90 to +90 degrees
    const angle = -90 + (speedValue / 100) * 180;
    const timer = setTimeout(() => setRotation(angle), 150);
    return () => clearTimeout(timer);
  }, [speedValue]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', padding: '15px 10px' }}>
      <div style={{ position: 'relative', width: '160px', height: '80px', overflow: 'hidden' }}>
        {/* Gauge Arc Background */}
        <svg width="160" height="80" viewBox="0 0 160 80">
          <path
            d="M 10 80 A 70 70 0 0 1 150 80"
            fill="none"
            stroke="var(--border)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 10 80 A 70 70 0 0 1 150 80"
            fill="none"
            stroke="url(#velocityGradient)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray="220"
            strokeDashoffset={220 - (speedValue / 100) * 220}
            style={{ transition: 'stroke-dashoffset 1.5s ease-out' }}
          />
          <defs>
            <linearGradient id="velocityGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--success)" />
              <stop offset="60%" stopColor="var(--accent)" />
              <stop offset="100%" stopColor="var(--danger)" />
            </linearGradient>
          </defs>
        </svg>

        {/* Needle Hub */}
        <div 
          style={{
            position: 'absolute',
            bottom: '0',
            left: '50%',
            width: '12px',
            height: '12px',
            backgroundColor: 'var(--text-primary)',
            borderRadius: '50%',
            transform: 'translate(-50%, 50%)',
            zIndex: 10
          }}
        />

        {/* Needle */}
        <div 
          style={{
            position: 'absolute',
            bottom: '0',
            left: '50%',
            width: '3px',
            height: '55px',
            backgroundColor: 'var(--text-primary)',
            transformOrigin: 'bottom center',
            transform: `translate(-50%, 0) rotate(${rotation}deg)`,
            transition: 'transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
            borderRadius: '2px'
          }}
        />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', width: '160px', marginTop: '4px', fontSize: '0.65rem', color: 'var(--text-secondary)' }}>
        <span>Optimal</span>
        <span style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{speedValue}% Capacity</span>
        <span>Overdraft</span>
      </div>
    </div>
  );
};
