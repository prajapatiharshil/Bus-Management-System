import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SkeletonLoaderProps {
  variant?: 'card' | 'text' | 'avatar' | 'chart' | 'table-row';
  lines?: number;
  className?: string;
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({
  variant = 'text',
  lines = 3,
  className,
}) => {
  const shimmer = {
    initial: { x: '-100%' },
    animate: { x: '100%' },
    transition: { repeat: Infinity, duration: 1.5, ease: 'linear' as const },
  };

  const Shimmer = () => (
    <motion.div
      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
      initial={shimmer.initial}
      animate={shimmer.animate}
      transition={shimmer.transition}
    />
  );

  if (variant === 'card') {
    return (
      <div className={cn('relative overflow-hidden rounded-2xl bg-muted p-6', className)}>
        <Shimmer />
        <div className="space-y-4">
          <div className="h-4 w-1/3 rounded bg-muted-foreground/10" />
          <div className="h-8 w-2/3 rounded bg-muted-foreground/10" />
          <div className="flex gap-4">
            <div className="h-20 w-20 rounded-xl bg-muted-foreground/10" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-full rounded bg-muted-foreground/10" />
              <div className="h-4 w-3/4 rounded bg-muted-foreground/10" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'avatar') {
    return (
      <div className={cn('relative overflow-hidden', className)}>
        <Shimmer />
        <div className="h-12 w-12 rounded-full bg-muted-foreground/10" />
      </div>
    );
  }

  if (variant === 'chart') {
    return (
      <div className={cn('relative overflow-hidden rounded-2xl bg-muted p-6 h-64', className)}>
        <Shimmer />
        <div className="flex h-full items-end justify-around gap-4">
          {[40, 70, 55, 85, 45, 65, 75].map((height, i) => (
            <div
              key={i}
              className="w-8 rounded-t-lg bg-muted-foreground/10"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'table-row') {
    return (
      <div className={cn('relative overflow-hidden flex items-center gap-4 p-4', className)}>
        <Shimmer />
        <div className="h-10 w-10 rounded-lg bg-muted-foreground/10" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-1/4 rounded bg-muted-foreground/10" />
          <div className="h-3 w-1/3 rounded bg-muted-foreground/10" />
        </div>
        <div className="h-6 w-20 rounded-full bg-muted-foreground/10" />
      </div>
    );
  }

  return (
    <div className={cn('relative overflow-hidden space-y-2', className)}>
      <Shimmer />
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-4 rounded bg-muted-foreground/10"
          style={{ width: `${100 - i * 15}%` }}
        />
      ))}
    </div>
  );
};

export default SkeletonLoader;
