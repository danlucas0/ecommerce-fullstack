import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <section className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/20 to-slate-900 p-10 shadow-2xl">
          <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
            Sistema de pagamentos
          </span>

          <h1 className="mt-6 text-5xl font-bold">
            Plataforma de Pagamentos Digital
          </h1>

          <p className="mt-4 max-w-2xl text-slate-300">
            Gerencie produtos, processe pagamentos via Pix ou cartão
            e acompanhe o histórico de pedidos em uma interface moderna.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/pagamentos"
              className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Ir para pagamentos
            </Link>

            <Link
              href="/pedidos"
              className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Ver pedidos
            </Link>
          </div>
        </section>

        <section className="mt-10 grid gap-6 md:grid-cols-3">
          <Link
            href="/produtos"
            className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/10"
          >
            <h2 className="text-2xl font-bold">Produtos</h2>
            <p className="mt-2 text-slate-400">
              Veja o catálogo com imagem, descrição e preço.
            </p>
          </Link>

          <Link
            href="/pagamentos"
            className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/10"
          >
            <h2 className="text-2xl font-bold">Pagamentos</h2>
            <p className="mt-2 text-slate-400">
              Escolha produto, método e gere o Pix ou confirme cartão.
            </p>
          </Link>

          <Link
            href="/pedidos"
            className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/10"
          >
            <h2 className="text-2xl font-bold">Pedidos</h2>
            <p className="mt-2 text-slate-400">
              Acompanhe os pagamentos e o histórico recente.
            </p>
          </Link>
        </section>
      </div>
    </main>
  );
}