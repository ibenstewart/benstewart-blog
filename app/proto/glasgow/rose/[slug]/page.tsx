import { slugParams } from '../../../data';
import { Lattice } from '../../Art';
import { GEntry } from '../../Entry';

export const generateStaticParams = slugParams;
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <GEntry id="rose" slug={(await params).slug} mark={() => <span className="r-mark"><Lattice n={3} cell={7} gap={4} /></span>} />;
}
