import clsx from 'clsx';
import { ReactNode } from 'react';

type Align = 'left' | 'center' | 'right';
type Tone = 'default' | 'on-dark';

export interface SectionHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: Align;
  className?: string;
  tone?: Tone;
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className,
  tone = 'default',
}: SectionHeaderProps) {
  return (
    <div
      className={clsx(
        'space-y-4',
        align === 'center' && 'text-center mx-auto',
        align === 'right' && 'text-right ml-auto',
        align === 'left' && 'text-left',
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={clsx(
            'section-eyebrow',
            tone === 'on-dark' && 'text-white/70',
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={clsx(
          'section-title',
          tone === 'on-dark' && 'text-white',
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={clsx(
            'section-subtitle',
            align === 'center' && 'mx-auto',
            align === 'right' && 'ml-auto',
            tone === 'on-dark' && 'text-white/80',
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
