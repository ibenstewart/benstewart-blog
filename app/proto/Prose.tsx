import Link from 'next/link';
import React, { ComponentPropsWithoutRef, ReactNode } from 'react';
import { headingId } from '@/mdx-components';

/**
 * Renders a real entry's MDX inside a prototype. Every visual component is
 * swapped for a plain, class-named element so each direction's stylesheet
 * decides how it looks; header, end-of-entry nav and schema are rendered by
 * the prototype page itself, so they're blanked here. Links to other entries
 * stay inside the prototype.
 */
type Kids = { children?: ReactNode };
const nothing = () => null;

const calloutLabel: Record<string, string> = { insight: 'Insight', warning: 'Worth knowing', tip: 'Try this', story: 'Story' };

export function protoComponents(base: string) {
  return {
    PostHeader: nothing,
    PostNav: nothing,
    PostSchema: nothing,
    FAQJsonLd: nothing,
    PersonSchema: nothing,
    h1: (p: ComponentPropsWithoutRef<'h1'>) => <h2 {...p} />,
    h2: ({ children, ...p }: ComponentPropsWithoutRef<'h2'>) => (
      <h2 id={headingId(children)} {...p}>{children}</h2>
    ),
    h3: (p: ComponentPropsWithoutRef<'h3'>) => <h3 {...p} />,
    h4: (p: ComponentPropsWithoutRef<'h4'>) => <h4 {...p} />,
    p: (p: ComponentPropsWithoutRef<'p'>) => <p {...p} />,
    ul: (p: ComponentPropsWithoutRef<'ul'>) => <ul {...p} />,
    ol: (p: ComponentPropsWithoutRef<'ol'>) => <ol {...p} />,
    li: (p: ComponentPropsWithoutRef<'li'>) => <li {...p} />,
    em: (p: ComponentPropsWithoutRef<'em'>) => <em {...p} />,
    strong: (p: ComponentPropsWithoutRef<'strong'>) => <strong {...p} />,
    blockquote: (p: ComponentPropsWithoutRef<'blockquote'>) => <blockquote {...p} />,
    hr: () => <hr />,
    img: ({ alt, ...p }: ComponentPropsWithoutRef<'img'>) => (
      // eslint-disable-next-line @next/next/no-img-element
      <img alt={alt} loading="lazy" {...p} />
    ),
    a: ({ href = '', children, ...p }: ComponentPropsWithoutRef<'a'>) => {
      if (href.startsWith('/posts/')) return <Link href={`${base}/${href.slice(7)}`} {...p}>{children}</Link>;
      if (href.startsWith('/') || href.startsWith('#')) return <a href={href} {...p}>{children}</a>;
      return <a href={href} target="_blank" rel="noopener noreferrer" {...p}>{children}</a>;
    },
    Callout: ({ children, type = 'insight', label }: Kids & { type?: string; label?: string }) => (
      <aside className="x-callout" data-type={type}>
        <p className="x-label">{label ?? calloutLabel[type]}</p>
        <div className="x-body">{children}</div>
      </aside>
    ),
    KeyPoint: ({ children }: Kids) => (
      <aside className="x-key">
        <p className="x-label">Key point</p>
        <div className="x-body">{children}</div>
      </aside>
    ),
    PullQuote: ({ children, author }: Kids & { author?: string }) => (
      <figure className="x-pull">
        <blockquote>{children}</blockquote>
        {author && <figcaption className="x-label">{author}</figcaption>}
      </figure>
    ),
    TLDR: ({ children }: Kids) => (
      <section className="x-tldr" aria-label="In short">
        <h2 className="x-label">In short</h2>
        <div className="x-body">{children}</div>
      </section>
    ),
    Scenario: ({ speaker, children }: Kids & { speaker: string }) => (
      <div className="x-scn" data-me={speaker === 'Me' ? '' : undefined}>
        <span className="x-label">{speaker}</span>
        <div className="x-bubble">{children}</div>
      </div>
    ),
    Lede: ({ children }: Kids) => <div className="x-lede">{children}</div>,
    Collapsible: ({ title, children }: Kids & { title: string }) => (
      <details className="x-more">
        <summary>{title}</summary>
        <div className="x-body">{children}</div>
      </details>
    ),
    Divider: () => <hr />,
    Figure: ({ src, alt, caption, credit, width, hero, screenshot }: { src: string; alt: string; caption?: string; credit?: string; width?: string; hero?: boolean; screenshot?: boolean }) => (
      <figure className="x-fig" data-hero={hero ? '' : undefined} data-shot={screenshot ? '' : undefined}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading={hero ? 'eager' : 'lazy'} style={width ? { maxWidth: `min(100%, ${width})` } : undefined} />
        {caption && !hero && (
          <figcaption>
            {caption}
            {credit && <span> · {credit}</span>}
          </figcaption>
        )}
      </figure>
    ),
  };
}

/** Loads an entry's compiled MDX. */
export async function loadEntry(slug: string) {
  const mod = await import(`@/app/posts/${slug}/page.mdx`);
  return mod.default as React.ComponentType<{ components?: Record<string, unknown> }>;
}

export async function ProseBody({ slug, base, className = 'x-prose' }: { slug: string; base: string; className?: string }) {
  const Body = await loadEntry(slug);
  return (
    <div className={className}>
      <Body components={protoComponents(base)} />
    </div>
  );
}
