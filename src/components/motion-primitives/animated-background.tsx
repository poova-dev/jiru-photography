import { cn } from '../../lib/utils';
import { AnimatePresence, motion } from 'motion/react';
import type { Transition } from 'motion/react';
import { Children, cloneElement, useEffect, useState, useId } from 'react';
import type { ReactElement } from 'react';

export type AnimatedBackgroundProps = {
  children:
    | ReactElement<{ 'data-id': string; className?: string; children?: React.ReactNode }>[]
    | ReactElement<{ 'data-id': string; className?: string; children?: React.ReactNode }>;
  defaultValue?: string;
  value?: string;
  onValueChange?: (newActiveId: string | null) => void;
  className?: string;
  transition?: Transition;
  enableHover?: boolean;
};

export function AnimatedBackground({
  children,
  defaultValue,
  value,
  onValueChange,
  className,
  transition,
  enableHover = false,
}: AnimatedBackgroundProps) {
  const [internalActiveId, setInternalActiveId] = useState<string | null>(
    defaultValue ?? null
  );
  const uniqueId = useId();
  const activeId = value !== undefined ? value : internalActiveId;

  const handleSetActiveId = (id: string | null) => {
    setInternalActiveId(id);
    if (onValueChange) {
      onValueChange(id);
    }
  };

  useEffect(() => {
    if (defaultValue !== undefined) {
      setInternalActiveId(defaultValue);
    }
  }, [defaultValue]);

  return Children.map(children, (child, index) => {
    const id = child.props['data-id'];

    const interactionProps = enableHover
      ? {
          onMouseEnter: () => handleSetActiveId(id),
          onMouseLeave: () => handleSetActiveId(null),
        }
      : {
          onClick: () => handleSetActiveId(id),
        };

    return cloneElement(
      child as ReactElement<Record<string, unknown>>,
      {
        key: index,
        className: cn('relative inline-flex items-center justify-center', child.props.className),
        'data-checked': activeId === id ? 'true' : 'false',
        ...interactionProps,
        children: (
          <>
            <AnimatePresence initial={false}>
              {activeId === id && (
                <motion.div
                  layoutId={`background-${uniqueId}`}
                  className={cn('absolute inset-0', className)}
                  transition={transition}
                  initial={{ opacity: value !== undefined ? 1 : 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                />
              )}
            </AnimatePresence>
            <span className="z-10 relative inline-flex items-center gap-1.5">{child.props.children}</span>
          </>
        ),
      }
    );
  });
}
