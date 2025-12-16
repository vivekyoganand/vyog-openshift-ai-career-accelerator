import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL || 'http://localhost:3000'),
  title: 'Dr. Vivek Yoganand - OpenShift Platform Engineer Training',
  description: 'Ex-RedHat Principal Engineer with 15+ years experience offering comprehensive OpenShift Platform Engineer training. Join FREE demo session on December 28th, 2025.',
  keywords: [
    'OpenShift training',
    'OpenShift Platform Engineer',
    'Kubernetes training',
    'DevOps training',
    'Container orchestration',
    'Cloud architecture',
    'RedHat OpenShift',
    'Dr Vivek Yoganand',
    'OpenShift certification',
    'DevOps certification'
  ],
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg'
  },
  openGraph: {
    title: 'Dr. Vivek Yoganand - OpenShift Platform Engineer Training',
    description: 'Ex-RedHat Principal Engineer with 15+ years experience offering comprehensive OpenShift Platform Engineer training',
    images: ['/og-image.png'],
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dr. Vivek Yoganand - OpenShift Platform Engineer Training',
    description: 'Ex-RedHat Principal Engineer with 15+ years experience offering comprehensive OpenShift Platform Engineer training',
    images: ['/og-image.png']
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script src="https://apps.abacus.ai/chatllm/appllm-lib.js" async></script>
      </head>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
