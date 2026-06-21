import React, { useState, useEffect } from 'react';
import { Wifi, Battery, Signal } from 'lucide-react';

export default function PhoneFrame({ children }) {
  const [time, setTime] = useState('');

  // Keep phone status bar time updated
  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      let hours = date.getHours();
      let minutes = date.getMinutes();
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      minutes = minutes < 10 ? '0' + minutes : minutes;
      setTime(`${hours}:${minutes} ${ampm}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="phone-device card-shadow">
      {/* Top Dynamic Island / Notch */}
      <div className="phone-notch">
        <div className="phone-camera" />
      </div>

      {/* Top Status Bar */}
      <div className="phone-status-bar font-display">
        <span>{time}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <Signal size={12} strokeWidth={2.5} />
          <Wifi size={12} strokeWidth={2.5} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
            <span style={{ fontSize: '0.65rem', marginRight: '1px' }}>84%</span>
            <Battery size={14} strokeWidth={2.5} style={{ transform: 'rotate(0deg)' }} />
          </div>
        </div>
      </div>

      {/* Internal screen container */}
      <div className="phone-screen">
        {children}
      </div>

      {/* Bottom Physical Home Indicator */}
      <div className="phone-home-indicator" />
    </div>
  );
}
