import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Lock, ChevronLeft } from 'lucide-react';

export default function Auth({ onLogin }) {
  const [method, setMethod] = useState(null); // 'google' or 'phone'
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState(['', '', '', '']);

  const handlePhoneSubmit = (e) => {
    e.preventDefault();
    if (phoneNumber.length >= 10) {
      setOtpSent(true);
    }
  };

  const handleOtpChange = (idx, value) => {
    if (value.length > 1) return;
    const newCode = [...otpCode];
    newCode[idx] = value;
    setOtpCode(newCode);

    // Auto-focus next input
    if (value && idx < 3) {
      const nextInput = document.getElementById(`otp-${idx + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleOtpKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !otpCode[idx] && idx > 0) {
      const prevInput = document.getElementById(`otp-${idx - 1}`);
      if (prevInput) {
        prevInput.focus();
        const newCode = [...otpCode];
        newCode[idx - 1] = '';
        setOtpCode(newCode);
      }
    }
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otpCode.every(v => v !== '')) {
      onLogin('Simran Pandit');
    }
  };

  const handleGoogleLogin = () => {
    onLogin('Simran Pandit');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '2rem 1.5rem', justifyContent: 'space-between' }} className="bg-gradient-premium">
      
      {/* Top Bar / Back button */}
      <div>
        {method && (
          <button
            onClick={() => {
              if (otpSent) {
                setOtpSent(false);
              } else {
                setMethod(null);
              }
            }}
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
            Back
          </button>
        )}
      </div>

      {/* Main Content Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', margin: '2rem 0' }}>
        
        <AnimatePresence mode="wait">
          {/* 1. Selection screen */}
          {!method && (
            <motion.div
              key="select"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
            >
              <div>
                <h1 className="font-display" style={{ fontSize: '1.9rem', fontWeight: '800', color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
                  Let's get started.
                </h1>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
                  Create an account or sign in to secure your transaction analytics.
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {/* Google Sign In */}
                <button
                  onClick={handleGoogleLogin}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '12px',
                    width: '100%',
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border)',
                    borderRadius: '16px',
                    padding: '14px',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    fontWeight: '600',
                    color: 'var(--text-primary)',
                    boxShadow: 'var(--shadow)',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--accent)'}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border)'}
                >
                  <Mail size={16} style={{ color: 'var(--accent)' }} />
                  Continue with Google
                </button>

                {/* Phone OTP */}
                <button
                  onClick={() => setMethod('phone')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '12px',
                    width: '100%',
                    backgroundColor: 'var(--text-primary)',
                    border: 'none',
                    borderRadius: '16px',
                    padding: '14px',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    fontWeight: '600',
                    color: 'var(--bg)',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <Phone size={16} />
                  Use Phone Number
                </button>
              </div>
            </motion.div>
          )}

          {/* 2. Phone Input Screen */}
          {method === 'phone' && !otpSent && (
            <motion.form
              key="phone-input"
              onSubmit={handlePhoneSubmit}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
            >
              <div>
                <h2 className="font-display" style={{ fontSize: '1.7rem', fontWeight: '800', color: 'var(--text-primary)' }}>
                  Your phone number.
                </h2>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  We will send a one-time verification passcode.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '8px', width: '100%' }}>
                <div style={{ padding: '14px', border: '1px solid var(--border)', borderRadius: '16px', backgroundColor: 'var(--card)', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '600' }}>
                  +91
                </div>
                <input
                  type="tel"
                  placeholder="Enter 10-digit number"
                  autoFocus
                  maxLength={10}
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                  style={{
                    flex: 1,
                    padding: '14px 18px',
                    border: '1px solid var(--border)',
                    borderRadius: '16px',
                    backgroundColor: 'var(--card)',
                    color: 'var(--text-primary)',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)'
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={phoneNumber.length < 10}
                style={{
                  width: '100%',
                  backgroundColor: 'var(--text-primary)',
                  color: 'var(--bg)',
                  border: 'none',
                  borderRadius: '16px',
                  padding: '14px',
                  fontSize: '0.85rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  opacity: phoneNumber.length === 10 ? 1 : 0.5,
                  transition: 'opacity 0.2s'
                }}
              >
                Send Code
              </button>
            </motion.form>
          )}

          {/* 3. OTP Code Verification Screen */}
          {method === 'phone' && otpSent && (
            <motion.form
              key="otp-input"
              onSubmit={handleVerifyOtp}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
            >
              <div>
                <h2 className="font-display" style={{ fontSize: '1.7rem', fontWeight: '800', color: 'var(--text-primary)' }}>
                  Verify code.
                </h2>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  Sent to +91 {phoneNumber.replace(/(\d{5})(\d{5})/, '$1 $2')}
                </p>
              </div>

              {/* OTP Digit Box Fields */}
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                {otpCode.map((val, idx) => (
                  <input
                    key={idx}
                    id={`otp-${idx}`}
                    type="text"
                    pattern="\d*"
                    maxLength={1}
                    value={val}
                    autoFocus={idx === 0}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '16px',
                      border: '1.5px solid var(--border)',
                      backgroundColor: 'var(--card)',
                      color: 'var(--text-primary)',
                      fontSize: '1.4rem',
                      fontFamily: 'var(--font-display)',
                      fontWeight: '700',
                      textAlign: 'center',
                      boxShadow: 'var(--shadow)',
                    }}
                  />
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                  Didn't receive code?
                </span>
                <button
                  type="button"
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--accent)',
                    fontSize: '0.7rem',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                  onClick={() => setOtpCode(['', '', '', ''])}
                >
                  Resend Code
                </button>
              </div>

              <button
                type="submit"
                disabled={otpCode.some(v => v === '')}
                style={{
                  width: '100%',
                  backgroundColor: 'var(--text-primary)',
                  color: 'var(--bg)',
                  border: 'none',
                  borderRadius: '16px',
                  padding: '14px',
                  fontSize: '0.85rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  opacity: otpCode.every(v => v !== '') ? 1 : 0.5,
                  transition: 'opacity 0.2s'
                }}
              >
                Verify & Enter
              </button>
            </motion.form>
          )}
        </AnimatePresence>

      </div>

      {/* Bottom Legal Notice */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContext: 'center' }}>
        <Lock size={12} style={{ color: 'var(--text-secondary)' }} />
        <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>
          By continuing, you agree to our Secure Privacy Policy.
        </span>
      </div>

    </div>
  );
}
