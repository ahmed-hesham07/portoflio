import type { Metadata } from 'next';
import { Archivo } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';

const autography = localFont({
  src: '../../font/Autography.otf',
  variable: '--font-autography',
  display: 'swap',
  weight: '400',
});

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});

const title = 'Ahmed Seddik, Data Engineer: Python, SQL and PostgreSQL';
const description =
  'Ahmed Seddik is a data engineer in Alexandria, Egypt, building Python ETL pipelines, PostgreSQL data models and document-extraction systems. Open to internships and part-time roles.';

export const metadata: Metadata = {
  metadataBase: new URL('https://ahmedseddik.dev'),
  title,
  description,
  keywords: [
    'data engineer',
    'data engineering internship',
    'ETL pipelines',
    'Python',
    'SQL',
    'PostgreSQL',
    'AWS',
    'Alexandria Egypt',
  ],
  authors: [{ name: 'Ahmed Seddik', url: 'https://ahmedseddik.dev' }],
  openGraph: {
    title,
    description,
    url: 'https://ahmedseddik.dev',
    siteName: 'Ahmed Seddik',
    type: 'website',
  },
  twitter: { card: 'summary', title, description },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${archivo.variable} ${autography.variable}`}>
      <body>{children}</body>
    </html>
  );
}
