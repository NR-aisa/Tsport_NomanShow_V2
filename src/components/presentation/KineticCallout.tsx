import React from 'react';
import { motion } from 'framer-motion';
import { presentationEase } from '../../lib/presentationMotion';
import { LiveRouteLink } from './LiveRouteLink';

interface KineticCalloutProps {
  stepNumber: string;
  title: string;
  detail: string;
  delay?: number;
  route?: string;
  routeLabel?: string;
}

export const KineticCallout: React.FC<KineticCalloutProps> = ({
  stepNumber,
  title,
  detail,
  delay = 0,
  route,
  routeLabel,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.48, delay, ease: presentationEase }}
      className="flex items-stretch overflow-hidden rounded-2xl bg-[var(--pres-bg-card)] border border-white/10 hover:border-[var(--pres-accent)]/50 transition-colors duration-200"
    >
      <div className="flex-1 min-w-0 flex items-start gap-4 p-5">
        <div className="shrink-0 w-11 h-11 rounded-xl bg-[var(--pres-accent)]/15 border border-[var(--pres-accent)]/40 flex items-center justify-center font-heading font-bold text-lg text-[var(--pres-accent)]">
          {stepNumber}
        </div>
        <div className="min-w-0">
          <h4 className="font-heading font-bold text-xl text-white mb-1">{title}</h4>
          <p className="text-base text-[var(--pres-text-muted)] leading-relaxed">{detail}</p>
        </div>
      </div>
      {route && <LiveRouteLink variant="card-bay" route={route} label={routeLabel} />}
    </motion.div>
  );
};
