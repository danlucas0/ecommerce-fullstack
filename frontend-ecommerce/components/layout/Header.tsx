import Link from 'next/link';

const links = [
  { href: '/', label: 'Dashboard' },
  { href: '/produtos', label: 'Produtos' },
  { href: '/pagamentos', label: 'Pagamentos' },
  { href: '/pedidos', label: 'Pedidos' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold text-white">
          PayFlow
        </Link>

        <nav className="flex gap-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-xl px-4 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}