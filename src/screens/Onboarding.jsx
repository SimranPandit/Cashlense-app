import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, MessageSquare, Bell, ArrowRight } from 'lucide-react';

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(0);

  const nextStep = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  const skipToPermissions = () => {
    setStep(3);
  };

  const slides = [
    // Slide 1
    {
      title: "Know where your money goes.",
      subtitle: "Automatically track every payment without entering expenses manually.",
      element: (
        <div style={{ position: 'relative', width: '100%', height: '220px', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
          {/* Animated money waves */}
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              style={{
                position: 'absolute',
                width: `${140 + i * 40}px`,
                height: `${140 + i * 40}px`,
                borderRadius: '40%',
                border: '1.5px solid var(--accent)',
                opacity: 0.15 - i * 0.03,
              }}
              animate={{
                rotate: 360,
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 8 + i * 4,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          ))}
          <motion.div
            style={{
              width: '90px',
              height: '90px',
              borderRadius: '28px',
              backgroundColor: 'var(--accent)',
              boxShadow: '0 10px 25px var(--glow)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              zIndex: 10
            }}
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span style={{ fontSize: '2.5rem' }}>💳</span>
          </motion.div>
        </div>
      )
    },
    // Slide 2
    {
      title: "Built around your SMS.",
      subtitle: "Watch bank notifications transform instantly into rich, categorized financial insights.",
      element: (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', width: '100%', padding: '0 20px' }}>
          {/* SMS bubble transforms into insight block */}
          <motion.div
            style={{
              backgroundColor: 'var(--card)',
              border: '1px solid var(--border)',
              padding: '12px 16px',
              borderRadius: '16px 16px 16px 4px',
              fontSize: '0.75rem',
              color: 'var(--text-secondary)',
              alignSelf: 'flex-start',
              maxWidth: '85%',
              fontFamily: 'monospace'
            }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            "HDFC Bank: ₹1,250 debited for Zomato..."
          </motion.div>

          <motion.div 
            animate={{ rotate: 90, scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2, repeatDelay: 1 }}
            style={{ color: 'var(--accent)', margin: '5px 0' }}
          >
            <ArrowRight size={20} />
          </motion.div>

          <motion.div
            style={{
              backgroundColor: 'var(--accent)',
              color: 'white',
              padding: '12px 16px',
              borderRadius: '16px',
              alignSelf: 'flex-end',
              maxWidth: '85%',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              boxShadow: '0 8px 20px var(--glow)'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            <div style={{ backgroundColor: 'rgba(255,255,255,0.2)', padding: '6px', borderRadius: '8px' }}>
              🍔
            </div>
            <div>
              <div style={{ fontSize: '0.8rem', fontWeight: '700' }}>Zomato</div>
              <div style={{ fontSize: '0.65rem', opacity: 0.8 }}>Food • Today 11:24 PM</div>
            </div>
            <div style={{ marginLeft: 'auto', fontWeight: '700', fontSize: '0.95rem' }}>
              ₹1,250
            </div>
          </motion.div>
        </div>
      )
    },
    // Slide 3
    {
      title: "Smarter spending habits.",
      subtitle: "Personal financial coaching that adapts to you, helping you save without effort.",
      element: (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px', width: '100%', padding: '0 20px' }}>
          <div style={{ display: 'flex', gap: '8px', width: '100%' }}>
            {/* Mock insights grid */}
            <motion.div
              style={{
                flex: 1,
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '16px',
                padding: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px'
              }}
              animate={{ scale: [0.95, 1, 0.95] }}
              transition={{ duration: 6, repeat: Infinity }}
            >
              <span style={{ fontSize: '1rem' }}>📈</span>
              <span style={{ fontSize: '0.7rem', fontWeight: '600', color: 'var(--text-primary)' }}>Weekends</span>
              <span style={{ fontSize: '0.6rem', color: 'var(--text-secondary)' }}>You spend 42% more on Fridays.</span>
            </motion.div>

            <motion.div
              style={{
                flex: 1,
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '16px',
                padding: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px'
              }}
              animate={{ scale: [1, 0.95, 1] }}
              transition={{ duration: 6, repeat: Infinity }}
            >
              <span style={{ fontSize: '1rem' }}>💡</span>
              <span style={{ fontSize: '0.7rem', fontWeight: '600', color: 'var(--text-primary)' }}>Saving Goal</span>
              <span style={{ fontSize: '0.6rem', color: 'var(--text-secondary)' }}>On track to save ₹4,000 this month.</span>
            </motion.div>
          </div>

          <div style={{ width: '100%', height: '70px', backgroundColor: 'var(--card)', border: '1px solid var(--border)', borderRadius: '16px', display: 'flex', alignItems: 'center', padding: '0 15px', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--glow)', display: 'flex', alignItems: 'center', justifyContext: 'center', fontSize: '1rem' }}>
              🎯
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ width: '65%', height: '8px', backgroundColor: 'var(--accent)', borderRadius: '4px' }} />
              <div style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', marginTop: '6px' }}>Monthly Target: 82% Met</div>
            </div>
          </div>
        </div>
      )
    },
    // Slide 4: Permissions Screen
    {
      title: "Grant Access & Secure App",
      subtitle: "To track transactions automatically, ExpenseFlow AI requests secure permission accesses.",
      element: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%', padding: '0 10px' }}>
          {/* SMS Card */}
          <div style={{ display: 'flex', gap: '14px', backgroundColor: 'var(--card)', border: '1px solid var(--border)', padding: '14px', borderRadius: '16px', alignItems: 'flex-start' }}>
            <div style={{ backgroundColor: 'var(--glow)', color: 'var(--accent)', padding: '8px', borderRadius: '10px' }}>
              <MessageSquare size={18} />
            </div>
            <div style={{ flex: 1 }}>
              <h4 style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-primary)' }}>SMS Read Permissions</h4>
              <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: '1.4' }}>
                Used strictly to detect transactions alerts. We never read OTPs, personal conversations, or full card details.
              </p>
            </div>
          </div>

          {/* Notifications Card */}
          <div style={{ display: 'flex', gap: '14px', backgroundColor: 'var(--card)', border: '1px solid var(--border)', padding: '14px', borderRadius: '16px', alignItems: 'flex-start' }}>
            <div style={{ backgroundColor: 'var(--glow)', color: 'var(--accent)', padding: '8px', borderRadius: '10px' }}>
              <Bell size={18} />
            </div>
            <div style={{ flex: 1 }}>
              <h4 style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-primary)' }}>Notifications Access</h4>
              <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: '1.4' }}>
                Delivers immediate in-app transaction notifications, weekly performance recaps, and safety warnings.
              </p>
            </div>
          </div>

          {/* Privacy Note */}
          <div style={{ display: 'flex', gap: '8px', padding: '10px 14px', backgroundColor: 'rgba(22, 163, 74, 0.06)', border: '1px dashed var(--success)', borderRadius: '12px', alignItems: 'center' }}>
            <ShieldCheck size={16} style={{ color: 'var(--success)' }} />
            <span style={{ fontSize: '0.6rem', color: 'var(--success)', fontWeight: '600' }}>
              Bank-grade 256-bit encryption. Local-first parser.
            </span>
          </div>
        </div>
      )
    }
  ];

  const current = slides[step];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '2rem 1.5rem 1rem 1.5rem', justifyContent: 'space-between', position: 'relative' }} className="bg-gradient-premium">
      
      {/* Top Header Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Progress dots */}
        <div style={{ display: 'flex', gap: '6px' }}>
          {slides.map((_, idx) => (
            <div
              key={idx}
              style={{
                width: step === idx ? '18px' : '6px',
                height: '6px',
                borderRadius: '99px',
                backgroundColor: step === idx ? 'var(--accent)' : 'var(--border)',
                transition: 'all 0.3s ease'
              }}
            />
          ))}
        </div>

        {/* Skip button (only on slides 0-2) */}
        {step < 3 && (
          <button 
            onClick={skipToPermissions}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-secondary)',
              fontSize: '0.75rem',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            Skip
          </button>
        )}
      </div>

      {/* Main Content (Image & Typography) */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '2rem', margin: '1rem 0' }}>
        
        {/* Center Illustration Slot */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            style={{ width: '100%', display: 'flex', justifyContent: 'center' }}
          >
            {current.element}
          </motion.div>
        </AnimatePresence>

        {/* Typography Text Section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <AnimatePresence mode="wait">
            <motion.h1
              key={step}
              className="font-display"
              style={{
                fontSize: '1.8rem',
                fontWeight: '800',
                color: 'var(--text-primary)',
                lineHeight: '1.25',
                letterSpacing: '-0.02em'
              }}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              {current.title}
            </motion.h1>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.p
              key={step}
              style={{
                fontSize: '0.8rem',
                color: 'var(--text-secondary)',
                lineHeight: '1.5',
                fontWeight: '400'
              }}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              {current.subtitle}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Button Action */}
      <div style={{ display: 'flex', width: '100%' }}>
        <button
          onClick={nextStep}
          style={{
            width: '100%',
            backgroundColor: 'var(--text-primary)',
            color: 'var(--bg)',
            border: 'none',
            borderRadius: '16px',
            padding: '14px 20px',
            fontSize: '0.85rem',
            fontWeight: '700',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)'
          }}
        >
          {step === 3 ? "Grant Access & Continue" : "Next"}
          <ArrowRight size={16} />
        </button>
      </div>

    </div>
  );
}
