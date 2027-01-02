import { motion } from 'motion/react';
import type { TargetAndTransition, Transition, Variants } from 'motion/react';
import React from 'react';
import { cn } from '../../lib/utils';

export type PresetType = 'blur' | 'fade-in-blur' | 'scale' | 'fade' | 'slide';
export type PerType = 'word' | 'char' | 'line';

export type TextEffectProps = {
  children: string;
  per?: PerType;
  as?: 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'span' | 'div';
  preset?: PresetType;
  delay?: number;
  speedReveal?: number;
  speedSegment?: number;
  trigger?: boolean;
  className?: string;
  segmentWrapperClassName?: string;
};

const defaultStaggerTimes: Record<PerType, number> = {
  char: 0.03,
  word: 0.06,
  line: 0.12,
};

const defaultContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const presetVariants: Record<PresetType, { container: Variants; item: Variants }> = {
  blur: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, filter: 'blur(12px)' },
      visible: { opacity: 1, filter: 'blur(0px)' },
    },
  },
  'fade-in-blur': {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, y: 18, filter: 'blur(8px)' },
      visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
    },
  },
  scale: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, scale: 0.85 },
      visible: { opacity: 1, scale: 1 },
    },
  },
  fade: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0 },
      visible: { opacity: 1 },
    },
  },
  slide: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0 },
    },
  },
};

const splitText = (text: string, per: PerType): string[] => {
  if (per === 'line') return text.split('\n');
  if (per === 'word') return text.split(/(\s+)/);
  return Array.from(text);
};

export function TextEffect({
  children,
  per = 'word',
  as = 'p',
  preset = 'fade-in-blur',
  delay = 0,
  speedReveal = 1,
  speedSegment = 1,
  trigger = true,
  className,
  segmentWrapperClassName,
}: TextEffectProps) {
  const MotionTag = motion[as] as typeof motion.p;
  const baseVariants = presetVariants[preset];
  const stagger = defaultStaggerTimes[per] / speedReveal;
  const baseDuration = 0.45 / speedSegment;

  const containerVariants: Variants = {
    hidden: baseVariants.container.hidden,
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: baseVariants.item.hidden,
    visible: {
      ...(baseVariants.item.visible as TargetAndTransition),
      transition: {
        duration: baseDuration,
        ease: [0.22, 1, 0.36, 1],
      } as Transition,
    },
  };

  const segments = splitText(children, per);

  return (
    <MotionTag
      initial="hidden"
      animate={trigger ? 'visible' : 'hidden'}
      variants={containerVariants}
      className={cn(per === 'line' ? 'flex flex-col' : '', className)}
    >
      {segments.map((segment, index) => {
        if (per === 'word' && /^\s+$/.test(segment)) {
          if (segment.includes('\n')) {
            return <br key={`br-${index}`} />;
          }
          return <React.Fragment key={`ws-${index}`}>{segment}</React.Fragment>;
        }
        return (
          <motion.span
            key={`${per}-${index}-${segment}`}
            variants={itemVariants}
            className={cn(
              per === 'line' ? 'block' : 'inline-block',
              segmentWrapperClassName
            )}
          >
            {segment}
          </motion.span>
        );
      })}
    </MotionTag>
  );
}
