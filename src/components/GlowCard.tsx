import React, { useState, useRef, ReactNode, MouseEvent, HTMLAttributes } from 'react';

interface GlowCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  key?: React.Key;
  className?: string;
  glowColor?: string;
  borderColor?: string;
  id?: string;
}

export default function GlowCard({
  children,
  className = '',
  glowColor = 'rgba(234, 179, 8, 0.15)',
  borderColor = 'rgba(234, 179, 8, 0.4)',
  id,
  ...props
}: GlowCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState<{ x: number; y: number }>({ x: -200, y: -200 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      id={id}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden transition-all duration-300 ${className}`}
    >
      {/* Dynamic Cursor-Following Glowing Background & Border Highlight */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-0"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, ${glowColor}, transparent 70%)`,
        }}
      />
      <div
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300 z-10"
        style={{
          opacity: isHovered ? 1 : 0,
          border: `1.5px solid ${borderColor}`,
          maskImage: `radial-gradient(220px circle at ${mousePosition.x}px ${mousePosition.y}px, black 35%, transparent 75%)`,
          WebkitMaskImage: `radial-gradient(220px circle at ${mousePosition.x}px ${mousePosition.y}px, black 35%, transparent 75%)`,
        }}
      />

      {/* Card Content Container */}
      <div className="relative z-10 w-full h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
}
