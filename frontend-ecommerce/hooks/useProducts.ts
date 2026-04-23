'use client';

import { useEffect, useState } from 'react';
import { API } from '@/services/api';
import { Produto } from '@/types/product';

export function useProducts() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState('');

  async function carregarProdutos() {
    try {
      const res = await fetch(`${API}/product`);
      const data = await res.json();
      setProdutos(data);
    } catch {
      setErro('Erro ao carregar produtos');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarProdutos();
  }, []);

  return {
    produtos,
    loading,
    erro,
    recarregar: carregarProdutos,
  };
}