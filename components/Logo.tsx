'use client';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function Logo({ className = '', size = 'md' }: LogoProps) {
  const sizeClasses = {
    sm: 'text-2xl',
    md: 'text-4xl',
    lg: 'text-6xl'
  };

  return (
    <div className={`flex items-center font-bold ${sizeClasses[size]} ${className}`}>
      <span className="bg-gradient-to-b from-cyan-400 to-cyan-600 bg-clip-text text-transparent">
        Othr
      </span>
      <div className="mx-2 h-8 w-px bg-gradient-to-b from-cyan-400 via-purple-500 to-violet-600" />
      <span className="bg-gradient-to-b from-violet-400 to-violet-600 bg-clip-text text-transparent">
        Verse
      </span>
    </div>
  );
} 