import { motion } from 'motion/react';
import type { TargetAndTransition, Transition, Variant } from 'motion/react';
import type { ReactNode } from 'react';
import { useRef } from 'react';
import { useInView } from 'motion/react';
import type { UseInViewOptions } from 'motion/react';

export type InViewProps = {
  children: ReactNode;
  variants?: {
    hidden: Variant;
    visible: Variant;
  };
  transition?: Transition;
  viewOptions?: UseInViewOptions;
  as?: 'div' | 'section' | 'article' | 'header' | 'span';
  once?: boolean;
  className?: string;
};

const defaultVariants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(4px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
};

export function InView({
  children,
  variants = defaultVariants,
  transition = { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  viewOptions = { margin: '0px 0px -60px 0px' },
  as = 'div',
  once = true,
  className,
}: InViewProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { ...viewOptions, once });
  const MotionComponent = motion[as] as typeof motion.div;

  return (
    <MotionComponent
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants}
      transition={transition as Transition<TargetAndTransition>}
      className={className}
    >
      {children}
    </MotionComponent>
  );
}
