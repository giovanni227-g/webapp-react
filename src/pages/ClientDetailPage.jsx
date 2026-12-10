import { useState, useEffect } from 'react'
import { useParams } from 'react-router'

function ClientDetailPage() {
  const { id } = useParams()
  const [client, setClient] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    fetch(`http://localhost:3000/api/clients/${id}`)
      .then((res) => {
        if (res.status === 404) {
          throw new Error('Cliente non trovato')
        }
        if (!res.ok) {
          throw new Error('Impossibile caricare il cliente')
        }
        return res.json()
      })
      .then((data) => {
        setClient(data)
      })
      .catch((err) => {
        if (err instanceof TypeError) {
          setError('Collegamento non riuscito')
        } else {
          setError(err.message)
        }
      })
      .finally(() => {
        setLoading(false)
      })
  }, [id])
  return (
    <div>
      <h1 className="text-3xl font-bold">Scheda Cliente {id}</h1>
      {loading && <p className="text-blue-600">Caricamento in corso...</p>}
      {error && <p className="text-red-600">{error}</p>}
      {client && (
        <p>
          {client.name} {client.surname}
        </p>
      )}
    </div>
  )
}

export default ClientDetailPage
