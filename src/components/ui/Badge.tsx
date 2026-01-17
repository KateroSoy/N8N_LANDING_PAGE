import React from 'react';

interface BadgeProps {
  tone?: 'success' | 'info' | 'warning' | 'default';
  children: React.ReactNode;
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ tone = 'default', children, className = '' }) => {
  const toneClasses = {
    success: "bg-green-500/10 text-green-400 border-green-500/20",
    info: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    warning: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    default: "bg-white/10 text-white border-white/20"
  };

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border backdrop-blur-sm ${toneClasses[tone]} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;