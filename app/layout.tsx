import type { Metadata, Viewport } from 'next';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/great-vibes/400.css';
import '@fontsource/tiro-devanagari-hindi/400.css';
import '@fontsource/jost/400.css';
import '@fontsource/jost/500.css';
import './globals.css';
import { wedding } from '@/lib/config';

const title = `${wedding.groom.name} & ${wedding.bride.name} · Wedding Invitation`;
export const metadata: Metadata = { title, description: `You are invited to our wedding in ${wedding.city}.`, openGraph: { title }, icons: { icon: 'data:,' } };
export const viewport: Viewport = { themeColor: '#fffcef' };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
