/* PROTOTYPE: three homepage directions for Ben to pick from (29 Dec 2026). Not for main. */
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllPosts } from '@/lib/posts';
import { chapters } from '@/lib/manual';
import { SITE_DESCRIPTION } from '@/lib/site';
import { ConeA } from '../../components/cone/Cone';
import './proto.css';

export const metadata: Metadata = { title: 'Homepage options', robots: { index: false, follow: false } };
export const dynamicParams = false;
export const generateStaticParams = () => ['a', 'b', 'c'].map((option) => ({ option }));

const SPOTS: Record<string, [number, number]> = {
  people: [548, 600], words: [600, 560], breaks: [510, 600], ai: [444, 600], self: [560, 600],
};
const STATUE = 'The Duke of Wellington statue in Glasgow with a traffic cone on its head';

export default async function Proto({ params }: { params: Promise<{ option: string }> }) {
  const { option } = await params;
  if (!['a', 'b', 'c'].includes(option)) notFound();
  const posts = await getAllPosts();
  const [latest] = posts;
  const street = option === 'b';

  return (
    <div className="col-full">
      <section className={`home-head ${street ? 'hh-street' : 'hh-statue'}`}>
        <div className="wrap">
          <div className="hh-text">
            <h1 className="display" aria-label="Ben Stewart">
              <span aria-hidden="true">Ben Stew<ConeA />rt</span>
            </h1>
            <p className="line">{SITE_DESCRIPTION}</p>
            <p className="why"><Link href="/bio#cone" className="text-link">Why the cone?</Link></p>
          </div>
          {!street && (
            <Image className="statue" src="/images/home/statue.png" alt={STATUE} width={597} height={1287} sizes="(max-width: 760px) 130px, 230px" priority />
          )}
        </div>
        {street && (
          <Image className="street" src="/images/home/street.jpg" alt={`${STATUE}, in the rain outside the Gallery of Modern Art`} width={3088} height={810} sizes="(max-width: 760px) 1000px, 100vw" priority />
        )}
      </section>

      <div className="wrap">
        <Link href={`/posts/${latest.slug}`} className="latest">
          <span className="label">Latest</span>
          <span className="t display">{latest.title}</span>
          {latest.subtitle && <span className="s">{latest.subtitle}</span>}
        </Link>
        <div className={`chapter-grid ${option === 'c' ? 'with-spots' : ''}`}>
          {chapters(posts).map(({ theme, entries }) =>
            entries.length === 0 ? null : (
              <section key={theme.id} aria-labelledby={`ch-${theme.id}`}>
                <div className="ch-head">
                  <h2 id={`ch-${theme.id}`} className="display">{theme.name}</h2>
                  {option === 'c' && (
                    <Image src={`/images/home/chapter-${theme.id}.png`} alt="" width={SPOTS[theme.id][0]} height={SPOTS[theme.id][1]} sizes="140px" />
                  )}
                </div>
                <ol role="list" className="entry-list">
                  {[...entries].reverse().map(({ post }) => (
                    <li key={post.slug}><Link href={`/posts/${post.slug}`}>{post.title}</Link></li>
                  ))}
                </ol>
              </section>
            )
          )}
        </div>
        <p className="mt-10">
          <Link href="/posts" className="text-link font-semibold">Every entry, by date <span aria-hidden className="nudge">→</span></Link>
        </p>
      </div>
    </div>
  );
}
