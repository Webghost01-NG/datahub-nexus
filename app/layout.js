import './globals.css';

export const metadata = {
  title: 'DataHub Nexus AI | Autonomous Metadata Context & Governance Engine',
  description: 'Autonomous metadata intelligence gateway providing lineage graphs, PII security scans, and schema context for production AI agents.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen flex flex-col bg-[#090d16] text-slate-100">
        {children}
      </body>
    </html>
  );
}
