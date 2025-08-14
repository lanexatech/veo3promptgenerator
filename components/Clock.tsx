import React, { useState, useEffect } from 'react';

const Clock: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timerId);
  }, []);

  const formatTime = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      timeZoneName: 'long',
      hour12: false,
    };
    return new Intl.DateTimeFormat('id-ID', options).format(date).replace(/\./g, ':');
  };

  return (
    <div className="text-center mb-6 animate-fadeInUp">
      <p className="text-md text-gray-500 font-medium bg-white/50 backdrop-blur-sm py-2 px-4 rounded-full inline-block shadow-sm border border-white/50">
        {formatTime(currentTime)}
      </p>
    </div>
  );
};

export default Clock;
