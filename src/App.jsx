import React, { useState, useEffect } from 'react';
// CashLens — Financial Coach powered by Groq AI + Firebase
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, 
  Clock, 
  BarChart3, 
  Sparkles, 
  Sun, 
  Moon, 
  Copy, 
  Check, 
  Code, 
  Settings, 
  Database,
  Calendar,
  Shield,
  Smartphone
} from 'lucide-react';

import PhoneFrame from './components/PhoneFrame';
import SMSInjector from './components/SMSInjector';
import Onboarding from './screens/Onboarding';
import Auth from './screens/Auth';
import Dashboard from './screens/Dashboard';
import Transactions from './screens/Transactions';
import Analytics from './screens/Analytics';
import InsightsHub from './screens/InsightsHub';
import WeeklyReport from './screens/WeeklyReport';

import { parseSMSGroq } from './utils/smsParser';

// Initial Mock Seed Transactions
const INITIAL_TRANSACTIONS = [
  {
    id: 'tx_1',
    amount: 1250,
    isDebit: true,
    merchant: 'Zomato',
    category: 'Food',
    timestamp: '11:24 PM',
    date: new Date().toISOString().split('T')[0], // Today
    source: 'UPI',
    rawText: 'HDFC Bank Alert: Rs 1,250.00 debited from Acct 5678 to Zomato on 20-06-2026. Ref: UPI-62045612. Avl Bal: Rs 18,460.'
  },
  {
    id: 'tx_2',
    amount: 240,
    isDebit: true,
    merchant: 'Swiggy',
    category: 'Food',
    timestamp: '02:15 PM',
    date: new Date().toISOString().split('T')[0], // Today
    source: 'UPI',
    rawText: 'Amt Sent: Rs.240 to Swiggy from HDFC Bank via UPI. Ref: 6202456.'
  },
  {
    id: 'tx_3',
    amount: 3200,
    isDebit: true,
    merchant: 'Zara',
    category: 'Shopping',
    timestamp: '06:10 PM',
    date: new Date(Date.now() - 86400000).toISOString().split('T')[0], // Yesterday
    source: 'Card',
    rawText: 'HDFC Bank Alert: Rs 3,200.00 debited from Acct 5678 to ZARA on 20-06-2026. Avl Bal: Rs 15,260.'
  },
  {
    id: 'tx_4',
    amount: 550,
    isDebit: true,
    merchant: 'Uber',
    category: 'Travel',
    timestamp: '09:30 AM',
    date: new Date(Date.now() - 172800000).toISOString().split('T')[0], // 2 Days Ago
    source: 'Card',
    rawText: 'Amex Alert: Spent Rs.550 at Uber Cabs on Credit Card ending 2004. Limit: Rs.2,40,000.'
  },
  {
    id: 'tx_5',
    amount: 75000,
    isDebit: false,
    merchant: 'Salary Credit',
    category: 'Income',
    timestamp: '09:00 AM',
    date: new Date(Date.now() - 259200000).toISOString().split('T')[0], // 3 Days Ago
    source: 'Bank',
    rawText: 'ICICI Bank: Acct 1092 credited with Salary INR 75,000.00 on 17-06-26. Info: Corp Payroll. Avl Bal: INR 92,400.'
  }
];

export default function App() {
  // Simulator States
  const [theme, setTheme] = useState('dark');
  const [isLogged, setIsLogged] = useState(false);
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [screen, setScreen] = useState('dashboard'); // dashboard, transactions, analytics, insights, weekly_report
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [apiKey, setApiKey] = useState('');
  
  // Developer Workspace State
  const [devTab, setDevTab] = useState('schema'); // schema, code, settings
  const [copiedText, setCopiedText] = useState('');

  // App notification state (SMS sliding toast)
  const [smsNotification, setSmsNotification] = useState(null);

  // Global Alert/Toast State (Share notices)
  const [globalToast, setGlobalToast] = useState('');

  // Handle Dynamic Theme Switching
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light-mode');
    } else {
      root.classList.remove('light-mode');
    }
  }, [theme]);

  // Handle SMS Injections
  const handleSMSInject = async (smsText) => {
    // Parse SMS
    const parsedTx = await parseSMSGroq(smsText, apiKey);
    
    // Add transaction
    setTransactions(prev => [parsedTx, ...prev]);

    // Show dynamic toast overlay inside phone
    setSmsNotification(parsedTx);
    
    // Dismiss notification toast after 4.5 seconds
    setTimeout(() => {
      setSmsNotification(null);
    }, 4500);
  };

  const handleDeleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const showGlobalToast = (text) => {
    setGlobalToast(text);
    setTimeout(() => {
      setGlobalToast('');
    }, 3000);
  };

  const handleShareInsight = (text) => {
    navigator.clipboard.writeText(text);
    showGlobalToast('Copied share card content to clipboard!');
  };

  // Mock Settings States
  const [biometrics, setBiometrics] = useState(true);
  const [appLock, setAppLock] = useState(false);

  // Helper copy functions
  const handleCopyCode = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(''), 2000);
  };

  const sqlSchema = `-- ExpenseFlow AI PostgreSQL Database Migrations Schema
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Users Profile Table
CREATE TABLE users (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT UNIQUE,
  email TEXT UNIQUE,
  health_score INTEGER DEFAULT 80,
  biometrics_enabled BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own profile" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id);

-- 2. Transactions Table (E2E Encrypted Fields)
CREATE TABLE transactions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  amount NUMERIC(12, 2) NOT NULL,
  is_debit BOOLEAN DEFAULT true NOT NULL,
  merchant TEXT NOT NULL,
  category TEXT DEFAULT 'Groceries' NOT NULL,
  source TEXT NOT NULL, -- UPI, Card, Bank
  raw_sms_encrypted TEXT NOT NULL, -- AES 256
  transaction_time TEXT NOT NULL,
  transaction_date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can CRUD own transactions" ON transactions FOR ALL USING (auth.uid() = user_id);

-- 3. AI Insights Table
CREATE TABLE insights (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  category TEXT NOT NULL, -- Patterns, Risks, Opportunities
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  metric TEXT,
  share_text TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE insights ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own insights" ON insights FOR SELECT USING (auth.uid() = user_id);
`;

  const reactNativeSMSHook = `// React Native Native SMS Listener Hook
import { useEffect } from 'react';
import { PermissionsAndroid, Platform } from 'react-native';
import { checkIfHasSMSPermission, requestReadSMSPermission, startReadSMS } from '@maniac-tech/react-native-expo-read-sms';
import { supabase } from '../supabaseClient';
import { parseSMSLocal } from '../utils/smsParser';

export const useSMSListener = (userId) => {
  useEffect(() => {
    if (Platform.OS !== 'android') return;

    const initSMSListener = async () => {
      try {
        const hasPermission = await checkIfHasSMSPermission();
        if (!hasPermission.hasReadSmsPermission || !hasPermission.hasReceiveSmsPermission) {
          const granted = await requestReadSMSPermission();
          if (!granted) return;
        }

        // Start native broadcast receiver
        startReadSMS(
          async (status, sms, error) => {
            if (status === 'success') {
              const parsed = parseSMSLocal(sms);
              
              // Insert transaction into database
              const { data, error: dbErr } = await supabase
                .from('transactions')
                .insert([{
                  user_id: userId,
                  amount: parsed.amount,
                  is_debit: parsed.isDebit,
                  merchant: parsed.merchant,
                  category: parsed.category,
                  source: parsed.source,
                  raw_sms_encrypted: parsed.rawText, // In prod, encrypt via CryptoES
                  transaction_time: parsed.timestamp,
                  transaction_date: parsed.date
                }]);

              if (dbErr) console.error("Database insert error:", dbErr);
            }
          },
          (err) => console.error("SMS listener error:", err)
        );
      } catch (err) {
        console.error("SMS listener init failed:", err);
      }
    };

    initSMSListener();
  }, [userId]);
};
`;

  return (
    <div className="simulator-layout">
      
      {/* LEFT SIDEBAR: SMS Injector Simulator */}
      <SMSInjector 
        onInject={handleSMSInject}
        onApiKeyChange={setApiKey}
        initialApiKey={apiKey}
      />

      {/* CENTER: Smartphone Device Frame */}
      <div className="phone-container">
        
        {/* Global Toast Notification inside Phone Container Workspace */}
        <AnimatePresence>
          {smsNotification && (
            <motion.div
              initial={{ y: -70, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -70, opacity: 0, scale: 0.95 }}
              className="phone-toast-overlay"
            >
              <div 
                style={{
                  backgroundColor: 'var(--card)',
                  border: '1px solid var(--accent)',
                  borderRadius: '16px',
                  padding: '12px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.15)'
                }}
              >
                <div style={{ fontSize: '1.4rem' }}>
                  {smsNotification.isDebit ? '🍔' : '💰'}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.65rem', color: 'var(--accent)', fontWeight: '700', textTransform: 'uppercase' }}>
                    New transaction detected
                  </div>
                  <div style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-primary)' }}>
                    {smsNotification.merchant}
                  </div>
                </div>
                <div style={{ textAlign: 'right', fontWeight: '700', fontSize: '0.9rem', color: smsNotification.isDebit ? 'var(--text-primary)' : 'var(--success)' }}>
                  {smsNotification.isDebit ? '-' : '+'}{smsNotification.amount.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <PhoneFrame>
          
          {/* Main Router Logic inside Phone Screen */}
          {!isOnboarded ? (
            <Onboarding onComplete={() => setIsOnboarded(true)} />
          ) : !isLogged ? (
            <Auth onLogin={() => setIsLogged(true)} />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
              
              {/* Internal Router Body */}
              <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
                <AnimatePresence mode="wait">
                  {screen === 'dashboard' && (
                    <motion.div key="dash" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ height: '100%' }}>
                      <Dashboard 
                        transactions={transactions} 
                        onNavigate={(s) => setScreen(s)} 
                        onShareInsight={handleShareInsight}
                      />
                    </motion.div>
                  )}
                  {screen === 'transactions' && (
                    <motion.div key="tx" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ height: '100%' }}>
                      <Transactions 
                        transactions={transactions} 
                        onDeleteTransaction={handleDeleteTransaction}
                      />
                    </motion.div>
                  )}
                  {screen === 'analytics' && (
                    <motion.div key="charts" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ height: '100%' }}>
                      <Analytics transactions={transactions} />
                    </motion.div>
                  )}
                  {screen === 'insights' && (
                    <motion.div key="ai" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ height: '100%' }}>
                      <InsightsHub onShareInsight={handleShareInsight} />
                    </motion.div>
                  )}
                  {screen === 'weekly_report' && (
                    <motion.div key="report" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ height: '100%' }}>
                      <WeeklyReport 
                        transactions={transactions} 
                        onClose={() => setScreen('dashboard')} 
                        onShareInsight={handleShareInsight}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* In-app Navigation Bar (Hidden in onboarding/auth/weekly report screens) */}
              {screen !== 'weekly_report' && (
                <div 
                  className="glass"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-around',
                    alignItems: 'center',
                    padding: '10px 0',
                    borderTop: '1px solid var(--glass-border)',
                    borderBottomLeftRadius: '36px',
                    borderBottomRightRadius: '36px',
                    zIndex: 80
                  }}
                >
                  <button
                    onClick={() => setScreen('dashboard')}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: screen === 'dashboard' ? 'var(--accent)' : 'var(--text-secondary)',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <Home size={18} strokeWidth={screen === 'dashboard' ? 2.5 : 2} />
                    <span style={{ fontSize: '0.6rem', fontWeight: screen === 'dashboard' ? '700' : '500' }}>Home</span>
                  </button>

                  <button
                    onClick={() => setScreen('transactions')}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: screen === 'transactions' ? 'var(--accent)' : 'var(--text-secondary)',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <Clock size={18} strokeWidth={screen === 'transactions' ? 2.5 : 2} />
                    <span style={{ fontSize: '0.6rem', fontWeight: screen === 'transactions' ? '700' : '500' }}>Timeline</span>
                  </button>

                  <button
                    onClick={() => setScreen('analytics')}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: screen === 'analytics' ? 'var(--accent)' : 'var(--text-secondary)',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <BarChart3 size={18} strokeWidth={screen === 'analytics' ? 2.5 : 2} />
                    <span style={{ fontSize: '0.6rem', fontWeight: screen === 'analytics' ? '700' : '500' }}>Analytics</span>
                  </button>

                  <button
                    onClick={() => setScreen('insights')}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: screen === 'insights' ? 'var(--accent)' : 'var(--text-secondary)',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <Sparkles size={18} strokeWidth={screen === 'insights' ? 2.5 : 2} />
                    <span style={{ fontSize: '0.6rem', fontWeight: screen === 'insights' ? '700' : '500' }}>Insights</span>
                  </button>
                </div>
              )}

            </div>
          )}

        </PhoneFrame>
      </div>

      {/* RIGHT SIDEBAR: Developer Sandbox & Configuration Workspace */}
      <div className="simulator-panel glass font-body card-shadow" style={{ borderRadius: '24px', margin: '1rem', border: '1px solid var(--border)' }}>
        
        {/* Tabs Headers */}
        <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border)', paddingBottom: '12px', marginBottom: '1.25rem' }}>
          {[
            { id: 'schema', label: 'SQL Schema', icon: <Database size={14} /> },
            { id: 'code', label: 'React Native', icon: <Code size={14} /> },
            { id: 'settings', label: 'Simulator Settings', icon: <Settings size={14} /> }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setDevTab(tab.id)}
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                padding: '8px',
                borderRadius: '8px',
                fontSize: '0.7rem',
                fontWeight: '600',
                cursor: 'pointer',
                backgroundColor: devTab === tab.id ? 'var(--accent)' : 'var(--card)',
                color: devTab === tab.id ? 'white' : 'var(--text-secondary)',
                border: '1px solid var(--border)'
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          
          {/* SQL Database Schema View */}
          {devTab === 'schema' && (
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Supabase / PostgreSQL migrations code</span>
                <button
                  onClick={() => handleCopyCode(sqlSchema, 'schema')}
                  style={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border)',
                    padding: '4px 8px',
                    borderRadius: '6px',
                    fontSize: '0.65rem',
                    color: 'var(--text-primary)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  {copiedText === 'schema' ? <Check size={12} style={{ color: 'var(--success)' }} /> : <Copy size={12} />}
                  Copy
                </button>
              </div>
              <pre
                style={{
                  flex: 1,
                  backgroundColor: 'var(--card)',
                  border: '1px solid var(--border)',
                  padding: '12px',
                  borderRadius: '12px',
                  fontSize: '0.65rem',
                  fontFamily: 'monospace',
                  overflow: 'auto',
                  color: 'var(--text-secondary)',
                  lineHeight: '1.4'
                }}
              >
                {sqlSchema}
              </pre>
            </div>
          )}

          {/* React Native Code view */}
          {devTab === 'code' && (
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: '500' }}>useSMSListener.ts (React Native + Expo hook)</span>
                <button
                  onClick={() => handleCopyCode(reactNativeSMSHook, 'code')}
                  style={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border)',
                    padding: '4px 8px',
                    borderRadius: '6px',
                    fontSize: '0.65rem',
                    color: 'var(--text-primary)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  {copiedText === 'code' ? <Check size={12} style={{ color: 'var(--success)' }} /> : <Copy size={12} />}
                  Copy
                </button>
              </div>
              <pre
                style={{
                  flex: 1,
                  backgroundColor: 'var(--card)',
                  border: '1px solid var(--border)',
                  padding: '12px',
                  borderRadius: '12px',
                  fontSize: '0.65rem',
                  fontFamily: 'monospace',
                  overflow: 'auto',
                  color: 'var(--text-secondary)',
                  lineHeight: '1.4'
                }}
              >
                {reactNativeSMSHook}
              </pre>
            </div>
          )}

          {/* Simulator Settings */}
          {devTab === 'settings' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              
              {/* Theme Settings */}
              <div>
                <h4 style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px' }}>Theme Selection</h4>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => setTheme('light')}
                    style={{
                      flex: 1,
                      padding: '10px',
                      borderRadius: '10px',
                      border: '1px solid var(--border)',
                      backgroundColor: theme === 'light' ? 'var(--text-primary)' : 'var(--card)',
                      color: theme === 'light' ? 'var(--bg)' : 'var(--text-primary)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      fontSize: '0.75rem',
                      fontWeight: '600'
                    }}
                  >
                    <Sun size={14} /> Light Mode
                  </button>
                  <button
                    onClick={() => setTheme('dark')}
                    style={{
                      flex: 1,
                      padding: '10px',
                      borderRadius: '10px',
                      border: '1px solid var(--border)',
                      backgroundColor: theme === 'dark' ? 'var(--text-primary)' : 'var(--card)',
                      color: theme === 'dark' ? 'var(--bg)' : 'var(--text-primary)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      fontSize: '0.75rem',
                      fontWeight: '600'
                    }}
                  >
                    <Moon size={14} /> Dark Mode
                  </button>
                </div>
              </div>

              {/* Simulation triggers */}
              <div>
                <h4 style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px' }}>Simulate System State</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <button
                    onClick={() => setScreen('weekly_report')}
                    disabled={!isLogged}
                    style={{
                      padding: '10px',
                      borderRadius: '10px',
                      border: '1px solid var(--border)',
                      backgroundColor: 'var(--card)',
                      color: 'var(--text-primary)',
                      cursor: isLogged ? 'pointer' : 'not-allowed',
                      opacity: isLogged ? 1 : 0.5,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      fontSize: '0.7rem',
                      fontWeight: '600'
                    }}
                  >
                    <Calendar size={14} /> Trigger Sunday Recap
                  </button>
                  <button
                    onClick={() => {
                      setTransactions(INITIAL_TRANSACTIONS);
                      showGlobalToast('Simulated database reset successfully!');
                    }}
                    style={{
                      padding: '10px',
                      borderRadius: '10px',
                      border: '1px solid var(--border)',
                      backgroundColor: 'var(--card)',
                      color: 'var(--danger)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      fontSize: '0.7rem',
                      fontWeight: '600'
                    }}
                  >
                    Reset Simulated DB
                  </button>
                </div>
              </div>

              {/* Security Features */}
              <div>
                <h4 style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px' }}>Security Controls</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  
                  {/* Biometric Toggle */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', backgroundColor: 'var(--card)', borderRadius: '12px', border: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Shield size={14} style={{ color: 'var(--accent)' }} />
                      <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-primary)' }}>Biometric Unlock</span>
                    </div>
                    <input 
                      type="checkbox" 
                      checked={biometrics}
                      onChange={() => setBiometrics(!biometrics)}
                      style={{ width: '30px', height: '16px', cursor: 'pointer' }}
                    />
                  </div>

                  {/* App Lock Toggle */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', backgroundColor: 'var(--card)', borderRadius: '12px', border: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Smartphone size={14} style={{ color: 'var(--accent)' }} />
                      <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-primary)' }}>App Pin Lock</span>
                    </div>
                    <input 
                      type="checkbox" 
                      checked={appLock}
                      onChange={() => setAppLock(!appLock)}
                      style={{ width: '30px', height: '16px', cursor: 'pointer' }}
                    />
                  </div>

                </div>
              </div>

            </div>
          )}

        </div>

        {/* Global Page Footer Status */}
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '10px', marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>
            CashLens Web Simulator — Node v24.14
          </span>
          <span style={{ fontSize: '0.65rem', color: 'var(--success)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--success)' }} />
            Simulator Active
          </span>
        </div>

      </div>

      {/* Global overlay toast message */}
      <AnimatePresence>
        {globalToast && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            style={{
              position: 'fixed',
              bottom: '24px',
              left: '50%',
              transform: 'translateX(-50%)',
              backgroundColor: '#111113',
              border: '1px solid #27272A',
              color: 'white',
              padding: '12px 24px',
              borderRadius: '99px',
              fontSize: '0.8rem',
              fontWeight: '600',
              zIndex: 1000,
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
            }}
          >
            {globalToast}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
