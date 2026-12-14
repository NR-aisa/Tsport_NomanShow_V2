import React, { useEffect, useState } from 'react';

interface ScaledSlideProps {
  children: React.ReactNode;
}

export const ScaledSlide: React.FC<ScaledSlideProps> = ({ children }) => {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      const s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
      const stageLeft = Math.max(0, (window.innerWidth - 1920 * s) / 2);
      setScale(s);
      const rootStyle = document.documentElement.style;
      rootStyle.setProperty('--pres-stage-scale', String(s));
      rootStyle.setProperty('--pres-stage-left', `${stageLeft}px`);
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  return (
    <div
      className="relative w-screen h-screen overflow-hidden flex items-center justify-center"
      style={{ backgroundColor: 'var(--pres-bg)' }}
    >
      <div
        style={{
          width: 1920,
          height: 1080,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
        className="relative shrink-0 overflow-hidden shadow-2xl"
      >
        {children}
      </div>
    </div>
  );
};
