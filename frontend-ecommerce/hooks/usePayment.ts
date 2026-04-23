'use client';

import { useState } from 'react';
import { API } from '@/services/api';
import { ResultadoPagamento } from '@/types/payment';

export function usePayment() {
  const [resultado, setResultado] = useState<ResultadoPagamento | null>(null);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState('');

  async function pagar(produtoId: number, metodo: 'pix' | 'card') {
    setLoading(true);
    setErro('');
    setResultado(null);

    try {
      const res = await fetch(`${API}/payment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ produtoId, metodo }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErro(data.message || 'Erro ao processar pagamento');
        return null;
      }

      setResultado(data);
      return data;
    } catch {
      setErro('Erro ao conectar com o servidor');
      return null;
    } finally {
      setLoading(false);
    }
  }

  return {
    resultado,
    loading,
    erro,
    pagar,
    limpar: () => setResultado(null),
  };
}