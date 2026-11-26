import { useState } from 'react';
import { CheckCircle, AlertTriangle, XCircle, X } from 'lucide-react';

const STATUS_CONFIG = {
  online: {
    icon: CheckCircle,
    message: 'All systems operational. PulseWorks AI is running smoothly.',
    className: 'online',
  },
  maintenance: {
    icon: AlertTriangle,
    message: 'Scheduled maintenance in progress. Some features may be temporarily unavailable.',
    className: 'maintenance',
  },
  unavailable: {
    icon: XCircle,
    message: 'Service disruption detected. Our team is actively working to restore full service.',
    className: 'unavailable',
  },
};

export default function SystemBanner() {
  const status = import.meta.env.VITE_SYSTEM_STATUS || 'online';
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  const config = STATUS_CONFIG[status] || STATUS_CONFIG.online;
  const Icon = config.icon;

  return (
    <div className={`system-banner ${config.className}`} role="alert">
      <div className="banner-left">
        <span className="banner-dot" />
        <Icon size={15} />
        <span>{config.message}</span>
      </div>
      <button
        className="banner-close"
        onClick={() => setVisible(false)}
        aria-label="Dismiss banner"
      >
        <X size={14} />
      </button>
    </div>
  );
}
