import clsx from 'clsx';
import { ElementType, ReactNode } from 'react';

type SectionBackground = 'default' | 'muted' | 'surface' | 'tinted' | 'brand' | 'gradient';

const backgroundStyles: Record<SectionBackground, string> = {
  default: 'bg-white text-text',
  muted: 'bg-background-subtle text-text',
  surface: 'bg-surface-DEFAULT text-text',
  tinted: 'bg-background-subtle text-text',
  brand: 'bg-neutral-900 text-white',
  gradient: 'bg-neutral-900 text-white',
};

export interface PageSectionProps {
  id?: string;
  as?: ElementType;
  background?: SectionBackground;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
  disablePadding?: boolean;
  disableContainer?: boolean;
}

export default function PageSection({
  id,
  as: Tag = 'section',
  background = 'default',
  className,
  containerClassName,
  children,
  disablePadding,
  disableContainer,
}: PageSectionProps) {
  return (
    <Tag
      id={id}
      className={clsx(
        backgroundStyles[background],
        disablePadding ? null : 'section-shell',
        className,
      )}
    >
      {disableContainer ? (
        children
      ) : (
        <div className={clsx('container-responsive overflow-hidden', containerClassName)}>
          {children}
        </div>
      )}
    </Tag>
  );
}
