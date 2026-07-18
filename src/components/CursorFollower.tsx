import React, { useState, useEffect } from 'react';

export const CursorFollower: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [followerPos, setFollowerPos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isHidden, setIsHidden] = useState(true);

  useEffect(() => {
    // Disable custom cursor on mobile viewports
    if (window.innerWidth <= 768) {
      setIsHidden(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsHidden(false);

      // Check if hovering over interactive elements
      const target = e.target as HTMLElement;
      if (
        target &&
        (target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.closest('button') ||
          target.closest('a') ||
          target.closest('.cursor-pointer') ||
          target.classList.contains('tap-target'))
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const handleMouseLeave = () => {
      setIsHidden(true);
    };

    const handleMouseEnter = () => {
      setIsHidden(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, []);

  // Soft elastic delay for the outer circle follower
  useEffect(() => {
    if (isHidden) return;

    let id: number;
    const updateFollower = () => {
      setFollowerPos(prev => {
        const dx = position.x - prev.x;
        const dy = position.y - prev.y;
        
        // Easing interpolation coefficient
        const ease = 0.16; 
        return {
          x: prev.x + dx * ease,
          y: prev.y + dy * ease,
        };
      });
      id = requestAnimationFrame(updateFollower);
    };
    id = requestAnimationFrame(updateFollower);
    return () => cancelAnimationFrame(id);
  }, [position, isHidden]);

  if (isHidden) return null;

  return (
    <>
      {/* Inner fast dot */}
      <div
        className="custom-cursor hidden md:block"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      />
      {/* Outer lazy trail circle */}
      <div
        className={`custom-cursor-follower hidden md:block ${
          isHovered ? 'w-[52px] h-[52px] bg-brand-emerald/10 border-brand-emerald border-2 shadow-lg shadow-brand-emerald/30' : ''
        }`}
        style={{
          left: `${followerPos.x}px`,
          top: `${followerPos.y}px`,
        }}
      />
    </>
  );
};
export default CursorFollower;
