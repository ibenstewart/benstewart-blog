import type { Metadata } from 'next';
import './proto.css';

export const metadata: Metadata = {
  title: 'Design prototypes',
  robots: { index: false, follow: false },
};

export default function ProtoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
