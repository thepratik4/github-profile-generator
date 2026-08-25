import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'GitProfile - AI GitHub Profile README Generator',
  description: 'Intelligent GitHub Profile README builder that analyzes GitHub activity, parses resumes, and generates customized Markdown profiles.',
  openGraph: {
    title: 'GitProfile - AI GitHub Profile README Generator',
    description: 'Intelligent GitHub Profile README builder that analyzes GitHub activity, parses resumes, and generates customized Markdown profiles.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GitProfile - AI GitHub Profile README Generator',
    description: 'Intelligent GitHub Profile README builder that analyzes GitHub activity, parses resumes, and generates customized Markdown profiles.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
