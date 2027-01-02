import { motion } from 'motion/react';
import type { Transition } from 'motion/react';
import { cn } from '../../lib/utils';

export type BorderTrailProps = {
  className?: string;
  size?: number;
  transition?: Transition;
  delay?: number;
  style?: React.CSSProperties;
};

export function BorderTrail({
  className,
  size = 80,
  transition,
  delay,
  style,
}: BorderTrailProps) {
  const DEFAULT_TRANSITION: Transition = {
    repeat: Infinity,
    duration: 6,
    ease: 'linear',
  };

  return (
    <div className="pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]">
      <motion.div
        className={cn('absolute aspect-square bg-[#D9BA77]', className)}
        style={{
          width: size,
          offsetPath: `rect(0 auto auto 0 round ${size}px)`,
          ...style,
        }}
        animate={{
          offsetDistance: ['0%', '100%'],
        }}
        transition={{
          ...(transition ?? DEFAULT_TRANSITION),
          delay,
        }}
      />
    </div>
  );
}
