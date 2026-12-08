import Link from 'next/link';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';

/** The in-copy link: ink text with a 3px cone-orange underline (`.text-link` in globals.css). */
export const textLinkClass = 'text-link';

type TextLinkProps = ComponentPropsWithoutRef<typeof Link> & {
  children: ReactNode;
  className?: string;
};

export function TextLink({ href, children, className, ...props }: TextLinkProps) {
  return (
    <Link href={href} className={className ? `${textLinkClass} ${className}` : textLinkClass} {...props}>
      {children}
    </Link>
  );
}
