import { slugParams } from '../../../data';
import { GEntry } from '../../Entry';

export const generateStaticParams = slugParams;
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <GEntry id="close" slug={(await params).slug} />;
}
