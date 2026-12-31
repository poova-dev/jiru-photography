import type { SVGProps } from 'react';

/**
 * Lucide-compatible monoline maternity icon matching the stroke style
 * of the neighboring Camera, Video, Heart, and Baby icons.
 */
export function MaternityIcon({
  className = 'w-6 h-6',
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Head */}
      <circle cx="10.4" cy="4.9" r="2.1" />
      {/* Flowing maternity silhouette */}
      <path d="M7.9 21c.15-3.9.1-8.2 1.7-11 .45-.8 1.1-1.2 1.85-1 .95.25 1.35 1.25 1.55 2.45 1.85.8 3.15 2.25 2.95 4.2-.2 1.4-1 2.35-2.05 2.95.5.75.9 1.55 1.1 2.4Z" />
      {/* Gently cradling arm */}
      <path d="M10.45 11.7c-.1 1.95 1.0 3.35 3.15 3.65" />
    </svg>
  );
}
