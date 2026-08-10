import './globals.css';

export const metadata = {
  title: 'DataHub Nexus AI - Metadata & Context Engine for Production AI Agents',
  description: 'Autonomous metadata context governance, data lineage provenance, and PII security engine for production AI agents, built for DataHub.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0A0D14] text-slate-100 font-sans antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
