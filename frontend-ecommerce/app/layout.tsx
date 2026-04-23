import './globals.css';
import { Header } from '@/components/layout/Header';

export const metadata = {
  title: 'PayFlow',
  description: 'Sistema de pagamentos com Pix e cartão',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-slate-950 text-white">
        <Header />
        {children}
      </body>
    </html>
  );
}