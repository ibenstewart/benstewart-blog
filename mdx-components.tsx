import React, { ComponentPropsWithoutRef, isValidElement, ReactNode } from 'react';
import Link from 'next/link';
import { highlight } from 'sugar-high';
import { ArticleJsonLd, FAQJsonLd, PersonJsonLd } from './app/components/JsonLd';
import { getAllPosts } from './lib/posts';
import { THEMES } from './lib/manual';
import { PostNav } from './app/components/PostNav';
import { PostHeader } from './app/components/PostHeader';
import { textLinkClass } from './app/components/TextLink';
import { CodeBlock } from './app/components/CodeBlock';
import { HeroImage } from './app/components/HeroImage';
import { PostImage } from './app/components/PostImage';
import { getImageDimensions } from './lib/image-dimensions';
import { Quadrant } from './app/components/Quadrant';
import { Stats } from './app/components/Stats';
import { TweetEmbed } from './app/components/TweetEmbed';

type HeadingProps = ComponentPropsWithoutRef<'h1'>;
type ParagraphProps = ComponentPropsWithoutRef<'p'>;
type ListProps = ComponentPropsWithoutRef<'ul'>;
type ListItemProps = ComponentPropsWithoutRef<'li'>;
type AnchorProps = ComponentPropsWithoutRef<'a'>;
type BlockquoteProps = ComponentPropsWithoutRef<'blockquote'>;
type ImgProps = ComponentPropsWithoutRef<'img'>;

// Custom component types
type CalloutProps = {
  children: ReactNode;
  type?: 'insight' | 'warning' | 'tip' | 'story';
  /** Overrides the type's default label, e.g. "Try it on Monday". */
  label?: string;
};

type PullQuoteProps = {
  children: ReactNode;
  author?: string;
};

type DividerProps = {
  style?: 'dots' | 'line' | 'space' | 'wave';
};

type KeyPointProps = {
  children: ReactNode;
};

type ScenarioProps = {
  speaker: string;
  children: ReactNode;
};

type TLDRProps = {
  children: ReactNode;
};

type CollapsibleProps = {
  title: string;
  children: ReactNode;
};

type TimelineProps = {
  children: ReactNode;
};

type EventProps = {
  year: string;
  title: string;
  children?: ReactNode;
};

/** The widest a Figure is shown, in CSS pixels: its `width` if that's in px, else its column. */
function figureMaxWidth(width: string | undefined, screenshot: boolean | undefined): number {
  const px = width?.match(/^(\d+(?:\.\d+)?)px$/);
  if (px) return Math.min(Number(px[1]), screenshot ? 960 : 680);
  return screenshot ? 960 : 680;
}

type FigureProps = {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
  width?: string;
  hero?: boolean;
  /** A screenshot: sits in the wide column with a 2px ink frame. */
  screenshot?: boolean;
};

type LedeProps = {
  children: ReactNode;
};

type PostSchemaProps = {
  title: string;
  description: string;
  date: string;
  lastModified?: string;
  slug: string;
  image?: string;
};

/**
 * A post's BlogPosting JSON-LD. The chapter and themes come from the post's
 * own metadata by slug, so `articleSection` always matches the entry header.
 */
async function PostSchema({ title, description, date, lastModified, slug, image }: PostSchemaProps) {
  const posts = await getAllPosts(undefined, { includeDrafts: true });
  const themes = (posts.find((p) => p.slug === slug)?.themes ?? [])
    .map((id) => THEMES.find((t) => t.id === id)?.name)
    .filter((name): name is string => Boolean(name));
  return (
    <ArticleJsonLd
      title={title}
      description={description}
      date={date}
      lastModified={lastModified}
      url={`https://www.benstewart.ai/posts/${slug}`}
      image={image}
      section={themes[0]}
      keywords={themes}
    />
  );
}

const calloutLabels: Record<Required<CalloutProps>['type'], string> = {
  insight: 'Insight',
  warning: 'Worth knowing',
  tip: 'Try this',
  story: 'Story',
};

type FenceProps = { className?: string; children?: ReactNode };

/** Plain text of a heading's children, for its id. */
function textOf(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return '';
}

/** "The wrong question" -> "the-wrong-question", for section links. */
export const headingId = (children: ReactNode) =>
  textOf(children).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Every look here lives in globals.css (docs/design/cone/DESIGN.md 5). None of
// these may wrap children in a <p> (docs/solutions/ui-bugs/
// mdx-component-p-wrapper-invalid-nesting.md).
const components = {
  h1: (props: HeadingProps) => <h1 className="display text-[clamp(3rem,8vw,5.5rem)]" {...props} />,
  h2: ({ children, ...props }: HeadingProps) => (
    <h2 id={headingId(children)} className="prose-h2" {...props}>
      {children}
    </h2>
  ),
  h3: ({ children, ...props }: HeadingProps) => (
    <h3 id={headingId(children)} className="prose-h3" {...props}>
      {children}
    </h3>
  ),
  h4: (props: HeadingProps) => <h4 className="text-[1.0625rem] leading-[1.4] font-bold" {...props} />,
  p: (props: ParagraphProps) => <p className="prose-text" {...props} />,
  ol: (props: ListProps) => <ol role="list" className="prose-ol prose-text" {...props} />,
  ul: (props: ListProps) => <ul role="list" className="prose-ul prose-text" {...props} />,
  li: (props: ListItemProps) => <li {...props} />,
  em: (props: ComponentPropsWithoutRef<'em'>) => <em className="italic" {...props} />,
  strong: (props: ComponentPropsWithoutRef<'strong'>) => <strong className="font-bold" {...props} />,
  a: ({ href, children, ...props }: AnchorProps) => {
    if (href?.startsWith('/')) {
      return (
        <Link href={href} className={textLinkClass} {...props}>
          {children}
        </Link>
      );
    }
    if (href?.startsWith('#')) {
      return (
        <a href={href} className={textLinkClass} {...props}>
          {children}
        </a>
      );
    }
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={textLinkClass} {...props}>
        {children}
      </a>
    );
  },
  // Markdown images arrive inside a <p>, so this is a span-based pseudo-figure.
  img: ({ alt, src }: ImgProps) => (
    <span className="block text-center">
      {typeof src === 'string' && (
        <PostImage src={src} alt={alt ?? ''} maxWidth={680} className="mx-auto h-auto max-w-[min(100%,680px)]" />
      )}
      {alt && <span className="md-img-caption block">{alt}</span>}
    </span>
  ),
  // Fenced code: highlight only fences that name a language.
  pre: ({ children }: ComponentPropsWithoutRef<'pre'>) => {
    const fence = React.isValidElement<FenceProps>(children) ? children.props : {};
    const src = typeof fence.children === 'string' ? fence.children : null;
    const className = fence.className;
    let code: ReactNode;
    if (src !== null && className?.startsWith('language-')) {
      code = <code className={className} dangerouslySetInnerHTML={{ __html: highlight(src) }} />;
    } else if (src !== null) {
      code = <code className={className}>{src}</code>;
    } else {
      code = children;
    }
    return <CodeBlock>{code}</CodeBlock>;
  },
  // Inline code only; styled in globals.css, never highlighted.
  code: (props: ComponentPropsWithoutRef<'code'>) => <code {...props} />,
  Table: ({ data, caption }: { data: { headers: string[]; rows: string[][] }; caption?: string }) => (
    <table>
      {caption && <caption className="pb-2 text-left text-grey">{caption}</caption>}
      <thead>
        <tr>
          {data.headers.map((header, index) => (
            <th key={index} scope="col" className="border-b-4 border-ink px-3 py-2 text-left font-bold">
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.rows.map((row, index) => (
          <tr key={index}>
            {row.map((cell, cellIndex) => (
              <td key={cellIndex} className="border-b border-rule px-3 py-2">
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
  blockquote: (props: BlockquoteProps) => <blockquote className="prose-quote" {...props} />,
  hr: () => <hr className="prose-hr" />,
  Callout: ({ children, type = 'insight', label }: CalloutProps) => (
    <aside className="callout" data-type={type}>
      <p className="label">{label ?? calloutLabels[type]}</p>
      <div className="body">{children}</div>
    </aside>
  ),
  PullQuote: ({ children, author }: PullQuoteProps) => (
    <figure className="pull-quote">
      <blockquote>{children}</blockquote>
      {author && <figcaption className="label text-grey">{author}</figcaption>}
    </figure>
  ),
  Divider: ({ style = 'dots' }: DividerProps) => {
    if (style === 'space') return <div aria-hidden="true" className="h-12" />;
    return <hr className="prose-hr" />;
  },
  KeyPoint: ({ children }: KeyPointProps) => (
    <aside className="key-point">
      <p className="label">Key point</p>
      <div className="body">{children}</div>
    </aside>
  ),
  Scenario: ({ speaker, children }: ScenarioProps) => (
    <div className="scenario" data-me={speaker === 'Me' ? '' : undefined}>
      <span className="label">{speaker}</span>
      <div className="bubble">{children}</div>
    </div>
  ),
  TLDR: ({ children }: TLDRProps) => (
    <section aria-labelledby="in-short" className="tldr">
      <h2 id="in-short" className="label">In short</h2>
      <div className="body">{children}</div>
    </section>
  ),
  Collapsible: ({ title, children }: CollapsibleProps) => (
    <details className="collapsible group">
      <summary className="flex cursor-pointer list-none items-center gap-2.5 text-[1.0625rem] font-bold text-ink transition-colors select-none hover:text-cone-deep [&::-webkit-details-marker]:hidden">
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" className="h-3.5 w-3.5 shrink-0 text-cone-deep transition-transform group-open:rotate-90">
          <path d="M5.5 2.5 11 8l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
        </svg>
        {title}
      </summary>
      <div className="mt-[1.1em] [&>*+*]:mt-[1.1em]">{children}</div>
    </details>
  ),
  Timeline: ({ children }: TimelineProps) => (
    <div className="relative my-8">
      <div className="absolute top-2 bottom-2 left-[7px] w-1 bg-rule" />
      <div className="space-y-6">{children}</div>
    </div>
  ),
  Event: ({ year, title, children }: EventProps) => (
    <div className="relative pl-8">
      <div className="absolute top-1.5 left-0 h-[18px] w-[18px] border-4 border-cone bg-paper" />
      <div className="flex flex-row items-baseline gap-3 mob:flex-col mob:items-start mob:gap-1">
        <span className="label tabular-nums">{year}</span>
        <span className="font-bold text-ink">{title}</span>
      </div>
      {children && <div className="mt-1 text-base text-body">{children}</div>}
    </div>
  ),
  Figure: ({ src, alt, caption, credit, width, hero, screenshot }: FigureProps) => {
    if (hero) {
      return (
        <figure className="hero-fig col-wide">
          <HeroImage src={src} alt={alt} dims={getImageDimensions(src)} />
          {caption && (
            <figcaption>
              {caption}
              {credit && <span>{` · ${credit}`}</span>}
            </figcaption>
          )}
        </figure>
      );
    }
    return (
      <figure className={`prose-figure text-center ${screenshot ? 'col-wide' : ''}`}>
        <PostImage
          src={src}
          alt={alt}
          maxWidth={figureMaxWidth(width, screenshot)}
          className={`mx-auto h-auto ${screenshot ? 'shot' : ''}`}
          style={{ maxWidth: width ? `min(100%, ${width})` : screenshot ? '100%' : 'min(100%, 680px)' }}
        />
        {caption && (
          <figcaption>
            {caption}
            {credit && <span>{` · ${credit}`}</span>}
          </figcaption>
        )}
      </figure>
    );
  },
  Lede: ({ children }: LedeProps) => <div className="lede">{children}</div>,
  PostSchema: (props: PostSchemaProps) => <PostSchema {...props} />,
  FAQJsonLd: (props: { faqs: { question: string; answer: string }[] }) => <FAQJsonLd {...props} />,
  PostNav: (props: { slug: string; related?: string[] }) => <PostNav {...props} />,
  PostHeader: (props: { title: string; slug: string }) => <PostHeader {...props} />,
  Quadrant,
  Stats,
  TweetEmbed,
  PersonSchema: () => <PersonJsonLd />,
};

declare global {
  type MDXProvidedComponents = typeof components;
}

export function useMDXComponents(): MDXProvidedComponents {
  return components;
}
