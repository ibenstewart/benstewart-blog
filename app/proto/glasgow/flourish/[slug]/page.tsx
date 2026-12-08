import { slugParams } from '../../../data';
import { CHAPTER_SYMBOL, Symbol } from '../../Art';
import { GEntry } from '../../Entry';

export const generateStaticParams = slugParams;
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <GEntry id="flourish" slug={(await params).slug} mark={(e) => <span className="f-mark"><Symbol kind={CHAPTER_SYMBOL[e.chapter.id]} size={64} /></span>} />;
}
