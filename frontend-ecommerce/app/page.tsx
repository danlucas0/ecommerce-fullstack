'use client'

import { useState } from 'react'
import { API } from '@/services/api'

export default function Home() {
  const [metodo, setMetodo] = useState<'pix' | 'card'>('pix')
  const [resultado, setResultado] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  async function pagar() {
    setLoading(true)
    setResultado(null)

    try {
      const res = await fetch(`${API}/payment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          produtoId: 1,
          metodo,
        }),
      })

      const data = await res.json()
      setResultado(data)
    } catch (error) {
      console.error(error)
      setResultado({ error: 'Erro ao conectar com servidor' })
    }

    setLoading(false)
  }

  return (
    <div style={{ padding: 30 }}>
      <h1>💳 Sistema de Pagamento</h1>

      <h3>Escolha o método:</h3>

      <select
        value={metodo}
        onChange={(e) => setMetodo(e.target.value as 'pix' | 'card')}
      >
        <option value="pix">Pix</option>
        <option value="card">Cartão</option>
      </select>

      <br /><br />

      <button onClick={pagar}>
        {loading ? 'Processando...' : 'Pagar'}
      </button>

      <br /><br />

      {resultado && (
        <div>
          <h2>Resultado:</h2>

          <pre>{JSON.stringify(resultado, null, 2)}</pre>

          {resultado.metodo === 'pix' && (
            <div>
              <h3>QR Code:</h3>
              <p>{resultado.qrCode}</p>
            </div>
          )}

          {resultado.metodo === 'card' && (
            <div>
              <h3>Status:</h3>
              <p>{resultado.status}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}