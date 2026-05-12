import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [name, setName] = useState('')

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(setProducts)
  }, [])

  const submit = async (e) => {
    e.preventDefault()

    if (!name.trim()) return

    await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name })
    })

    setProducts([...products, { id: Date.now(), name }])
    setName('')
  }

  return (
    <div className="container">
      <div className="todo-card">
        <h1>✨ My ToDo List</h1>

        <form onSubmit={submit} className="todo-form">
          <input
            type="text"
            placeholder="Add a task..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <button type="submit">Add</button>
        </form>

        <ul className="todo-list">
          {products.map((p) => (
            <li key={p.id} className="todo-item">
              <span>{p.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App