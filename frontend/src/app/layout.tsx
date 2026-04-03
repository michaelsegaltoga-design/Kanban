import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'KanbanFlow | Professional Project Management',
  description: 'A premium, simple Kanban board for managing your projects and tasks effectively.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
