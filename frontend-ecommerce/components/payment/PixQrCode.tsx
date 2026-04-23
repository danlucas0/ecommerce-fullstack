'use client';

import QRCode from 'react-qr-code';

type Props = {
  qrCode: string;
  copiaECola?: string;
};

export function PixQrCode({ qrCode, copiaECola }: Props) {
  async function copiarPix() {
    await navigator.clipboard.writeText(copiaECola || qrCode);
    alert('Pix copiado com sucesso!');
  }

  return (
    <div className="mt-6 text-center">
      <h4 className="mb-4 text-lg font-semibold text-white">QR Code Pix</h4>

      <div className="mx-auto w-fit rounded-xl bg-white p-4">
        <QRCode value={qrCode} size={180} />
      </div>

      <div className="mt-4 rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-4 text-left">
        <p className="mb-2 text-sm font-semibold text-cyan-300">
          Pix copia e cola
        </p>

        <textarea
          readOnly
          value={copiaECola || qrCode}
          className="min-h-[120px] w-full rounded-lg bg-slate-950 p-3 text-xs text-slate-200 outline-none"
        />

        <button
          onClick={copiarPix}
          className="mt-3 rounded-xl bg-cyan-500 px-4 py-2 font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          Copiar Pix
        </button>
      </div>
    </div>
  );
}