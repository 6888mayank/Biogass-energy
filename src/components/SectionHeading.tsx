import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }: SectionHeadingProps) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <div className={`reveal max-w-3xl ${alignCls}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="heading-2">{title}</h2>
      {subtitle && <p className="mt-4 text-base leading-relaxed text-charcoal/70 dark:text-gray-300">{subtitle}</p>}
    </div>
  );
}
