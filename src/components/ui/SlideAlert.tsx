import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, AlertTriangle, Info, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

type AlertType = 'success' | 'warning' | 'error' | 'info';

interface SlideAlertProps {
  type: AlertType;
  title: string;
  message?: string;
  isVisible: boolean;
  onClose?: () => void;
  autoClose?: number;
  className?: string;
}

const alertConfig: Record<AlertType, { bg: string; border: string; icon: React.ElementType; iconColor: string }> = {
  success: { bg: 'bg-emerald-50', border: 'border-emerald-200', icon: CheckCircle, iconColor: 'text-emerald-500' },
  warning: { bg: 'bg-amber-50', border: 'border-amber-200', icon: AlertTriangle, iconColor: 'text-amber-500' },
  error: { bg: 'bg-red-50', border: 'border-red-200', icon: XCircle, iconColor: 'text-red-500' },
  info: { bg: 'bg-sky-50', border: 'border-sky-200', icon: Info, iconColor: 'text-sky-500' },
};

export const SlideAlert: React.FC<SlideAlertProps> = ({
  type,
  title,
  message,
  isVisible,
  onClose,
  autoClose,
  className,
}) => {
  const config = alertConfig[type];
  const Icon = config.icon;

  React.useEffect(() => {
    if (isVisible && autoClose && onClose) {
      const timer = setTimeout(onClose, autoClose);
      return () => clearTimeout(timer);
    }
  }, [isVisible, autoClose, onClose]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ x: '100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className={cn(
            'fixed top-4 right-4 z-50 max-w-sm rounded-2xl border p-4 shadow-lg backdrop-blur-xl',
            config.bg,
            config.border,
            className
          )}
        >
          <div className="flex items-start gap-3">
            <Icon className={cn('h-5 w-5 flex-shrink-0 mt-0.5', config.iconColor)} />
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-foreground">{title}</h4>
              {message && <p className="text-sm text-muted-foreground mt-1">{message}</p>}
            </div>
            {onClose && (
              <button
                onClick={onClose}
                className="flex-shrink-0 p-1 rounded-lg hover:bg-black/5 transition-colors"
              >
                <X className="h-4 w-4 text-muted-foreground" />
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SlideAlert;
