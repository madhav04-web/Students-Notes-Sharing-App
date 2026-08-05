import React from 'react';

export default function Avatar({ name, initials, bgColor, size = 'md' }) {
  const getInitials = (str) => {
    if (initials) return initials;
    if (!str) return 'U';
    const parts = str.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return str.substring(0, 2).toUpperCase();
  };

  const getRandomColor = (str) => {
    if (bgColor) return bgColor;
    const colors = ['#6366f1', '#10b981', '#8b5cf6', '#f59e0b', '#ec4899', '#06b6d4', '#3b82f6'];
    let hash = 0;
    for (let i = 0; i < (str || '').length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  };

  const displayInitials = getInitials(name);
  const color = getRandomColor(name);

  return (
    <div 
      className={`avatar-circle avatar-${size}`}
      style={{ backgroundColor: color }}
    >
      <span className="avatar-text">{displayInitials}</span>
    </div>
  );
}
