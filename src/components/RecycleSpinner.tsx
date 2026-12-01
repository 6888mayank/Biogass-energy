import { Recycle } from 'lucide-react';

/** Gentle looping recycle-arrows mark. */
export default function RecycleSpinner({ className = '', size = 24 }: { className?: string; size?: number }) {
  return (
    <Recycle
      aria-hidden="true"
      size={size}
      className={`animate-recycle-spin ${className}`}
      strokeWidth={1.6}
    />
  );
}
