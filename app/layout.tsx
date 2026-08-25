import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  metadataBase: new URL('https://gitprofile.dev'),
  title: 'GitProfile - AI GitHub Profile README Generator',
  description: 'Intelligent GitHub Profile README builder that analyzes GitHub activity, parses resumes, and generates customized Markdown profiles.',
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
  openGraph: {
    title: 'GitProfile - AI GitHub Profile README Generator',
    description: 'Intelligent GitHub Profile README builder that analyzes GitHub activity, parses resumes, and generates customized Markdown profiles.',
    type: 'website',
    images: ['/logo.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GitProfile - AI GitHub Profile README Generator',
    description: 'Intelligent GitHub Profile README builder that analyzes GitHub activity, parses resumes, and generates customized Markdown profiles.',
    images: ['/logo.png'],
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
