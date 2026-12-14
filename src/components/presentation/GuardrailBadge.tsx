import React from 'react';
import { ShieldCheck, AlertTriangle, Lock } from 'lucide-react';
import { LiveRouteLink } from './LiveRouteLink';

interface GuardrailBadgeProps {
  variant?: 'success' | 'warning' | 'danger';
  title: string;
  description: string;
  route?: string;
  routeLabel?: string;
}

export const GuardrailBadge: React.FC<GuardrailBadgeProps> = ({
  variant = 'warning',
  title,
  description,
  route,
  routeLabel,
}) => {
  const styles = {
    success: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-400',
    warning: 'border-amber-400/35 bg-amber-400/10 text-amber-300',
    danger: 'border-red-500/35 bg-red-500/10 text-red-400',
  }[variant];

  const Icon = variant === 'success' ? ShieldCheck : variant === 'danger' ? Lock : AlertTriangle;

  return (
    <div className={`rounded-2xl border ${styles} flex items-stretch overflow-hidden`}>
      <div className="flex-1 min-w-0 p-5 flex items-start gap-4">
        <Icon className="w-7 h-7 shrink-0 mt-0.5" />
        <div className="min-w-0">
          <h4 className="font-heading font-bold text-xl text-white mb-1">{title}</h4>
          <p className="text-base text-white/75 leading-relaxed">{description}</p>
        </div>
      </div>
      {route && <LiveRouteLink variant="card-bay" route={route} label={routeLabel} />}
    </div>
  );
};
