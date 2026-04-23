'use client';

import { useEffect, useState } from 'react';
import { API } from '@/services/api';
import { Pedido } from '@/types/order';

export function useOrders() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState('');

  async function carregarPedidos() {
    try {
      const res = await fetch(`${API}/orders`);
      const data = await res.json();
      setPedidos(data);
    } catch {
      setErro('Erro ao carregar pedidos');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarPedidos();
  }, []);

  return {
    pedidos,
    loading,
    erro,
    recarregar: carregarPedidos,
  };
}